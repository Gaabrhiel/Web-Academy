import { appendFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import type { Request, Response, NextFunction } from 'express';

type LogFormat = 'simples' | 'completo';

const logger = (format: LogFormat) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const logDir = process.env.LOG_DIR || 'logs';

    mkdirSync(logDir, { recursive: true });

    const logFile = path.join(logDir, 'access.log');

    const now = new Date().toISOString();

    let log = `${now} ${req.url} ${req.method}`;

    if (format === 'completo') {
      log += ` HTTP/${req.httpVersion} ${req.get('user-agent') || '-'}`;
    }

    log += '\n';

    appendFileSync(logFile, log);

    next();
  };
};

export default logger;
