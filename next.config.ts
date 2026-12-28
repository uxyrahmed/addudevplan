import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    // Enables React's <ViewTransition>, which is how page transitions and the
    // goal-badge morph are done here. See app/globals.css for the animations.
    viewTransition: true,
  },

  // Written into the build, so the feedback endpoint can tell staging from the
  // live site without depending on what the runtime chooses to expose.
  env: { DEPLOY_ENV: process.env.VERCEL_ENV ?? '' },

  // Staging and previews stay out of search results. Vercel adds this header
  // to its own preview addresses but not to a custom domain on a branch, which
  // is what staging.adducityplan.mv is.
  async headers() {
    if (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production') return []
    return [
      { source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ]
  },
}

export default nextConfig
