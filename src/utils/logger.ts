import winston from 'winston';

const lineFormat = winston.format.printf(
  ({ timestamp, level, message }) => `${timestamp} [${level.toUpperCase()}] ${message}`,
);

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(winston.format.timestamp({ format: 'HH:mm:ss.SSS' }), lineFormat),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/test-run.log', options: { flags: 'w' } }),
  ],
});
