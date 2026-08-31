export const API_PREFIX = "/api/v1" as const;
export const HEALTH_PATH = "/health" as const;
export const DEFAULT_API_PORT = 3001 as const;
export const DEFAULT_WEB_PORT = 3000 as const;

export const RUNTIME_ENVIRONMENTS = ["local", "test", "preview", "production"] as const;
export type RuntimeEnvironment = (typeof RUNTIME_ENVIRONMENTS)[number];

export const LOG_LEVELS = ["debug", "info", "warn", "error"] as const;
export type LogLevel = (typeof LOG_LEVELS)[number];
