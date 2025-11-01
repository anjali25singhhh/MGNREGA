import { config } from './config';

enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

function log(level: LogLevel, message: string, meta?: any) {
  const timestamp = new Date().toISOString();
  const logEntry = {
    timestamp,
    level,
    message,
    ...(meta && { meta }),
    env: config.nodeEnv,
  };

  if (config.nodeEnv === 'production') {
    // In production, send to monitoring service (e.g., Sentry, LogDNA)
    console.log(JSON.stringify(logEntry));
  } else {
    // In dev, pretty print
    console.log(`[${timestamp}] ${level}: ${message}`, meta || '');
  }
}

export const logger = {
  info: (message: string, meta?: any) => log(LogLevel.INFO, message, meta),
  warn: (message: string, meta?: any) => log(LogLevel.WARN, message, meta),
  error: (message: string, meta?: any) => log(LogLevel.ERROR, message, meta),
};
