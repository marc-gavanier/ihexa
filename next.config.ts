import { withSentryConfig } from '@sentry/nextjs/config';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  agentRules: false,
  serverExternalPackages: ['pg'],
  outputFileTracingIncludes: {
    '/*': ['./public/locales/**/*']
  },
  experimental: {
    agentUpgrade: false,
    optimizePackageImports: ['react-icons', 'effect', '@tanstack/react-form', 'motion']
  }
};

export default process.env.ENV === 'prod' ? withSentryConfig(nextConfig) : nextConfig;
