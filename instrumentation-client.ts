import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  enabled: process.env.NODE_ENV === 'production',

  // Errors-only mode for minimum main-thread overhead.
  // Raise to 0.1 (and remove excludeTracing above) if you want Web Vitals tracing.
  tracesSampleRate: 0,
})

// Only needed if you turn tracing back on later
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart