import debug, { Debugger } from 'debug';
import util from 'util';

export class LoggerService {
  logInstance: Debugger;

  constructor(context: string) {
    this.logInstance = debug(context);
  }

  /**
   * Logs a variable with a specified depth and context name.
   *
   * @param variable - The variable to log.
   * @param contextName - The context name for the log.
   * @param depth - The depth to which the variable should be logged.
   */
  static staticLog(variable: any, contextName: string, depth: number = 100): void {
    const log = debug(contextName);
    log(util.inspect(variable, { depth, colors: true }));
  }

  log(variable: any, depth: number = 100): void {
    this.logInstance(util.inspect(variable, { depth, colors: true }));
  }

  error(message: string, variable: any, depth: number = 100): void {
    this.logInstance(util.inspect(variable, { depth, colors: true }));
  }
}
