type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: any;
  stack?: string;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';

  private formatMessage(level: LogLevel, message: string, data?: any): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      data,
      stack: level === 'error' ? new Error().stack : undefined
    };
  }

  private log(entry: LogEntry) {
    if (this.isDevelopment) {
      const style = this.getConsoleStyle(entry.level);
      console.groupCollapsed(`%c[${entry.level.toUpperCase()}] ${entry.message}`, style);
      if (entry.data) {
        console.log('Data:', entry.data);
      }
      if (entry.stack) {
        console.log('Stack:', entry.stack);
      }
      console.log('Timestamp:', entry.timestamp);
      console.groupEnd();
    }

    // In production, send to logging service
    if (!this.isDevelopment) {
      this.sendToLoggingService(entry);
    }
  }

  private getConsoleStyle(level: LogLevel): string {
    const styles = {
      info: 'color: #3b82f6; font-weight: bold;',
      warn: 'color: #f59e0b; font-weight: bold;',
      error: 'color: #ef4444; font-weight: bold;',
      debug: 'color: #8b5cf6; font-weight: bold;'
    };
    return styles[level];
  }

  private sendToLoggingService(entry: LogEntry) {
    // Implement your logging service integration here
    // Example: send to Sentry, LogRocket, or custom endpoint
    try {
      // fetch('/api/logs', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(entry)
      // });
    } catch (error) {
      // Fallback to console in case logging service fails
      console.error('Failed to send log to service:', error);
    }
  }

  info(message: string, data?: any) {
    this.log(this.formatMessage('info', message, data));
  }

  warn(message: string, data?: any) {
    this.log(this.formatMessage('warn', message, data));
  }

  error(message: string, data?: any) {
    this.log(this.formatMessage('error', message, data));
  }

  debug(message: string, data?: any) {
    this.log(this.formatMessage('debug', message, data));
  }

  // Specific methods for common use cases
  apiError(endpoint: string, error: any) {
    this.error(`API Error at ${endpoint}`, {
      endpoint,
      error: error.message || error,
      status: error.status || 'Unknown'
    });
  }

  userAction(action: string, data?: any) {
    this.info(`User Action: ${action}`, data);
  }

  performanceMetric(metric: string, value: number, unit = 'ms') {
    this.debug(`Performance: ${metric}`, { value, unit });
  }
}

export const logger = new Logger();
export default logger;