import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

type LogLevel = 'INFO' | 'WARN' | 'ERROR';

type LogContext = {
  action: string;
  method?: string;
  path?: string;
  userId?: number;
  statusCode?: number;
  durationMs?: number;
  message?: string;
  metadata?: Record<string, unknown>;
};

const SENSITIVE_KEY =
  /password|passwd|secret|token|cookie|authorization|session|api[-_]?key/i;
const REDACTED = '[REDACTED]';

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 5) return '[Truncated]';
  if (value === null || typeof value !== 'object') return value;

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, depth + 1));
  }

  const result: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    result[key] = SENSITIVE_KEY.test(key)
      ? REDACTED
      : sanitizeValue(item, depth + 1);
  }
  return result;
}

function sanitizeMetadata(
  metadata?: Record<string, unknown>
): Record<string, unknown> | undefined {
  if (!metadata) return undefined;

  try {
    return JSON.parse(JSON.stringify(sanitizeValue(metadata))) as Record<
      string,
      unknown
    >;
  } catch {
    return undefined;
  }
}

export class AppLogger {
  private static instance: AppLogger | null = null;

  static getInstance(): AppLogger {
    if (!AppLogger.instance) {
      AppLogger.instance = new AppLogger();
    }
    return AppLogger.instance;
  }

  info(context: LogContext): void {
    this.write('INFO', context);
  }

  warn(context: LogContext): void {
    this.write('WARN', context);
  }

  error(context: LogContext): void {
    this.write('ERROR', context);
  }

  private write(level: LogLevel, context: LogContext): void {
    const metadata = sanitizeMetadata(context.metadata);
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      service: 'gymtrack',
      action: context.action,
      method: context.method,
      path: context.path,
      userId: context.userId,
      statusCode: context.statusCode,
      durationMs: context.durationMs,
      message: context.message,
      metadata,
    };

    const line = JSON.stringify(entry);
    if (level === 'ERROR') {
      console.error(line);
    } else if (level === 'WARN') {
      console.warn(line);
    } else {
      console.log(line);
    }

    void this.persist(level, context, metadata);
  }

  private async persist(
    level: LogLevel,
    context: LogContext,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    try {
      await prisma.activityLog.create({
        data: {
          level,
          action: context.action,
          method: context.method,
          path: context.path,
          userId: context.userId,
          statusCode: context.statusCode,
          durationMs: context.durationMs,
          message: context.message,
          metadata:
            metadata === undefined
              ? undefined
              : (metadata as Prisma.InputJsonValue),
        },
      });
    } catch {
      // Logging must never break the API response.
    }
  }
}
