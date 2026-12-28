import { createHmac, randomUUID } from 'node:crypto'
import { cookies, headers } from 'next/headers'
import { createAnonClient } from '@/lib/supabase/anon'
import { validateSubmission } from '@/lib/feedback-payload'

/**
 * Opaque per-browser token. Its only job is to let a resident change their mind:
 * a second send carrying the same token replaces the first basket instead of
 * filing a second one.
 *
 * httpOnly so page scripts cannot read or forge it, and a year long because a
 * consultation runs for months and a resident may come back to revise.
 */
const SUBMITTER_COOKIE = 'addu-submitter'
const SUBMITTER_MAX_AGE = 60 * 60 * 24 * 365

/**
 * Neither the token nor the address is stored as given — both are HMAC'd with a
 * server-side pepper first, so the database holds no reversible trace of who
 * responded. Without the pepper the hashes cannot be replayed against a guessed
 * IP list either, which a plain SHA-256 of an address would allow.
 */
function peppered(value: string, pepper: string) {
  return createHmac('sha256', pepper).update(value).digest('hex')
}

/**
 * The client address, as reported by whatever sits in front of the app.
 *
 * Spoofable by design — these are request headers — which is exactly why it is
 * used for nothing but coarse flood control, never for identity or for blocking
 * an individual.
 */
function clientAddress(h: Headers) {
  const forwarded = h.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0]!.trim()
  return h.get('x-real-ip')?.trim() || null
}

/**
 * Where the connection says it is, as Vercel's edge reports it: a country code,
 * a first-level region code and a city name. Nothing finer — the coordinates
 * Vercel also offers are not read — and all three are null off Vercel, where
 * the headers are never set.
 *
 * This is the network's location, not the resident's. IP location is coarse in
 * the Maldives — carriers route through a few gateways — so a basket sent from
 * Addu can be expected to read as Malé, or as the country alone; what this
 * separates reliably is the Maldives from abroad. The database checks the shape
 * again and keeps a place without a country out altogether.
 */
function connectionPlace(h: Headers) {
  const country = h.get('x-vercel-ip-country')?.trim().toUpperCase()
  if (!country || !/^[A-Z]{2}$/.test(country)) return { country: null, region: null, city: null }

  const region = h.get('x-vercel-ip-country-region')?.trim().toUpperCase()

  // Sent percent-encoded, so Malé arrives as `Mal%C3%A9`.
  let city: string | null = null
  try {
    city = decodeURIComponent(h.get('x-vercel-ip-city') ?? '').trim().slice(0, 80) || null
  } catch {
    // Not valid percent-encoding: dropped rather than stored half-read.
  }

  return {
    country,
    region: region && /^[A-Z0-9]{1,3}$/.test(region) ? region : null,
    city,
  }
}

/**
 * Anything that is not the live site: the staging domain and every preview.
 *
 * Preview deployments carry the same Supabase keys as production, so without
 * this a trial tap on staging would be filed with the council as a resident's
 * answer. The request is still validated and answered as usual, which keeps
 * every state of the feedback controls testable; it is just never stored.
 */
const isRehearsal = Boolean(process.env.DEPLOY_ENV) && process.env.DEPLOY_ENV !== 'production'

export async function POST(request: Request) {
  const writeSecret = process.env.FEEDBACK_WRITE_SECRET
  const pepper = process.env.FEEDBACK_HASH_SECRET
  if (!isRehearsal && (!writeSecret || !pepper)) {
    console.error('Feedback submission is not configured: set FEEDBACK_WRITE_SECRET and FEEDBACK_HASH_SECRET.')
    return Response.json({ error: 'We cannot receive responses right now. Your answers are saved on this device — please try again later.' }, { status: 503 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Expected JSON.' }, { status: 400 })
  }

  const validated = validateSubmission(body)
  if (!validated.ok) {
    return Response.json({ error: validated.error }, { status: 400 })
  }
  if (validated.unknownIds.length) {
    // Worth knowing about: it usually means a deployed basket outlived an edit
    // to lib/plan.ts, which the README warns against.
    console.warn(`Dropped ${validated.unknownIds.length} response(s) for unknown action ids.`)
  }

  if (isRehearsal || !writeSecret || !pepper) {
    return Response.json({ ok: true, responses: validated.responses.length, revised: false })
  }

  const cookieStore = await cookies()
  const existing = cookieStore.get(SUBMITTER_COOKIE)?.value
  const token = existing ?? randomUUID()

  const requestHeaders = await headers()
  const address = clientAddress(requestHeaders)
  const place = connectionPlace(requestHeaders)

  const supabase = createAnonClient()
  const { data, error } = await supabase.rpc('submit_feedback', {
    p_secret: writeSecret,
    p_submitter_hash: peppered(token, pepper),
    p_ip_hash: address ? peppered(address, pepper) : null,
    p_responses: validated.responses,
    p_country: place.country,
    p_region: place.region,
    p_city: place.city,
  })

  if (error) {
    // The function raises these; anything else is genuinely unexpected.
    if (error.message.includes('rate_limited')) {
      return Response.json(
        { error: 'This connection has sent feedback several times in the last hour. Your answers are saved on this device — please try again later.' },
        { status: 429 },
      )
    }
    if (error.message.includes('unauthorized')) {
      console.error('submit_feedback rejected the write secret — FEEDBACK_WRITE_SECRET is out of step with private.app_secrets.')
      return Response.json({ error: 'We cannot receive responses right now. Your answers are saved on this device — please try again later.' }, { status: 503 })
    }
    console.error('submit_feedback failed:', error.message)
    return Response.json(
      {
        error:
          'Your feedback could not be saved. Your answers are still on this device — please try sending again.',
      },
      { status: 502 },
    )
  }

  const result = data as { submissionId: string; revision: number; responses: number }

  // Set only after the write succeeded: a browser that got an error should be
  // able to retry as a first submission rather than as a revision of nothing.
  if (!existing) {
    cookieStore.set(SUBMITTER_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: SUBMITTER_MAX_AGE,
      path: '/',
    })
  }

  return Response.json({
    ok: true,
    responses: result.responses,
    // True when this replaced an earlier basket, so the panel can say so.
    revised: result.revision > 1,
  })
}

/**
 * Takes this browser's basket back out of the consultation.
 *
 * The submitter token is the whole of the authorisation, and it is only ever
 * read from the httpOnly cookie — never from the body — so this can reach one
 * basket and only one: the caller's own. The cookie is cleared with it, so what
 * the resident does next is a first submission rather than a revision of
 * something that is no longer there.
 */
export async function DELETE() {
  if (isRehearsal) return Response.json({ ok: true, removed: 0 })

  const writeSecret = process.env.FEEDBACK_WRITE_SECRET
  const pepper = process.env.FEEDBACK_HASH_SECRET
  if (!writeSecret || !pepper) {
    console.error('Feedback withdrawal is not configured: set FEEDBACK_WRITE_SECRET and FEEDBACK_HASH_SECRET.')
    return Response.json({ error: 'We cannot reach your feedback right now — please try again later.' }, { status: 503 })
  }

  const cookieStore = await cookies()
  const token = cookieStore.get(SUBMITTER_COOKIE)?.value

  // Nothing was ever filed from this browser, so there is nothing to take back
  // and the device can clear itself.
  if (!token) return Response.json({ ok: true, removed: 0 })

  const supabase = createAnonClient()
  const { data, error } = await supabase.rpc('withdraw_feedback', {
    p_secret: writeSecret,
    p_submitter_hash: peppered(token, pepper),
  })

  if (error) {
    if (error.message.includes('unauthorized')) {
      console.error('withdraw_feedback rejected the write secret — FEEDBACK_WRITE_SECRET is out of step with private.app_secrets.')
    } else {
      console.error('withdraw_feedback failed:', error.message)
    }
    // Deliberately not clearing the cookie: the basket is still filed, and
    // losing the token would make it unreachable for a retry.
    return Response.json(
      { error: 'Your feedback could not be withdrawn. Nothing has been changed — please try again.' },
      { status: 502 },
    )
  }

  cookieStore.delete(SUBMITTER_COOKIE)

  const result = data as { removed: number }
  return Response.json({ ok: true, removed: result.removed })
}
