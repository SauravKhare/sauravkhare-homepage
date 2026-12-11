import { withPayload } from "@payloadcms/next/withPayload";
import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images-na.ssl-images-amazon.com",
        port: "",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        port: "",
        pathname: "/t/p/**",
      },
    ],
  },
};

const configWithPayload = withPayload(nextConfig, {
  devBundleServerPackages: false,
});

export default process.env.NEXT_PUBLIC_SENTRY_DSN
  ? withSentryConfig(configWithPayload, {
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    silent: !process.env.CI,
    telemetry: false,

    // Keeps prerendered ISR HTML identical across regenerations unless content changes
    deterministicPrerenders: true,

    // Optional: disable if you don't need parameterized route names in the client bundle
    routeManifestInjection: false,

    bundleSizeOptimizations: {
      excludeDebugStatements: true,
      // Keep true if you only want error tracking (set false if you enable tracing)
      excludeTracing: true,
    },
  })
  : configWithPayload