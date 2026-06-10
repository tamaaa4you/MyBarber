/**
 * Custom Logger Utility
 */

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

class Logger {
  static getTimestamp() {
    return new Date().toISOString();
  }

  static info(message, data = null) {
    console.log(
      `${colors.cyan}[INFO]${colors.reset} ${colors.bright}${this.getTimestamp()}${colors.reset} - ${message}`
    );
    if (data) {
      console.log(data);
    }
  }

  static success(message, data = null) {
    console.log(
      `${colors.green}[SUCCESS]${colors.reset} ${colors.bright}${this.getTimestamp()}${colors.reset} - ${message}`
    );
    if (data) {
      console.log(data);
    }
  }

  static warn(message, data = null) {
    console.warn(
      `${colors.yellow}[WARN]${colors.reset} ${colors.bright}${this.getTimestamp()}${colors.reset} - ${message}`
    );
    if (data) {
      console.warn(data);
    }
  }

  static error(message, error = null) {
    console.error(
      `${colors.red}[ERROR]${colors.reset} ${colors.bright}${this.getTimestamp()}${colors.reset} - ${message}`
    );
    if (error) {
      if (error.stack) {
        console.error(error.stack);
      } else {
        console.error(error);
      }
    }
  }

  static debug(message, data = null) {
    if (process.env.NODE_ENV === 'development') {
      console.log(
        `${colors.magenta}[DEBUG]${colors.reset} ${colors.bright}${this.getTimestamp()}${colors.reset} - ${message}`
      );
      if (data) {
        console.log(data);
      }
    }
  }

  static http(method, url, statusCode, responseTime) {
    const color = statusCode >= 500 ? colors.red : statusCode >= 400 ? colors.yellow : colors.green;
    console.log(
      `${colors.blue}[HTTP]${colors.reset} ${colors.bright}${this.getTimestamp()}${colors.reset} - ${method} ${url} ${color}${statusCode}${colors.reset} ${responseTime}ms`
    );
  }

  static database(message, data = null) {
    console.log(
      `${colors.cyan}[DB]${colors.reset} ${colors.bright}${this.getTimestamp()}${colors.reset} - ${message}`
    );
    if (data) {
      console.log(data);
    }
  }
}

module.exports = Logger;
