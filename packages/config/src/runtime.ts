import { z } from "zod";

import {
  API_PREFIX,
  DEFAULT_API_PORT,
  DEFAULT_WEB_PORT,
  LOG_LEVELS,
  RUNTIME_ENVIRONMENTS,
} from "./constants";

/**
 * Parses non-secret runtime settings supplied by an app or test harness.
 * Secret material (database URLs, auth secrets and OAuth credentials) is
 * deliberately outside this shared package.
 */
export const RuntimeConfigSchema = z.object({
  environment: z.enum(RUNTIME_ENVIRONMENTS).default("local"),
  apiBaseUrl: z.url().default(`http://localhost:${DEFAULT_API_PORT}`),
  apiPrefix: z.string().regex(/^\/[^\s]*$/).default(API_PREFIX),
  apiPort: z.coerce.number().int().min(1).max(65535).default(DEFAULT_API_PORT),
  webPort: z.coerce.number().int().min(1).max(65535).default(DEFAULT_WEB_PORT),
  corsOrigins: z.array(z.url()).default([`http://localhost:${DEFAULT_WEB_PORT}`]),
  logLevel: z.enum(LOG_LEVELS).default("info"),
});

export type RuntimeConfig = z.infer<typeof RuntimeConfigSchema>;

export function parseRuntimeConfig(input: unknown): RuntimeConfig {
  return RuntimeConfigSchema.parse(input);
}
