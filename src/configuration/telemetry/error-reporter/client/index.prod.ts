import { createSentryReporter } from '@arckit/telemetry/error-reporter';
import * as Sentry from '@sentry/nextjs';
import { clientEnv } from '@/env/env.client';
import { DATA_COLLECTION } from '../data-collection';

export const errorReporter = createSentryReporter();

export const register = (): void => {
  if (!clientEnv.NEXT_PUBLIC_SENTRY_DSN) return;
  Sentry.init({ dsn: clientEnv.NEXT_PUBLIC_SENTRY_DSN, tracesSampleRate: 0, dataCollection: DATA_COLLECTION });
};

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
