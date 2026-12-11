import { withLogger as createWithLogger } from '@arckit/nextjs/telemetry';
import { getIdentity, getScope, getTrace } from '@arckit/telemetry/context';
import { createPinoLogger } from '@arckit/telemetry/logger';
import pino from 'pino';
import pretty from 'pino-pretty';

const destination = pino.multistream([
  { level: 'trace', stream: pino.destination({ dest: '.logs/app.jsonl', mkdir: true }) },
  { level: 'trace', stream: pretty({ colorize: true }) }
]);

export const logger = createPinoLogger({
  options: { level: 'trace' },
  destination,
  getScope,
  getIdentity,
  getTrace
});

export const withLogger = createWithLogger(logger);
