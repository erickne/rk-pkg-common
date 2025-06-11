import { LoggerService } from './logger.service';
import debug from 'debug';
import util from 'util';

jest.mock('debug');
jest.mock('util', () => ({
  inspect: jest.fn().mockReturnValue('inspected-output'),
  deprecate: jest.fn(),
}));

describe('LoggerService', () => {
  let loggerService: LoggerService;
  const context = 'test-context';
  const mockDebugInstance = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (debug as unknown as jest.Mock).mockReturnValue(mockDebugInstance);
    loggerService = new LoggerService(context);
  });

  describe('constructor', () => {
    test('should create a log instance with the correct context', () => {
      expect(debug).toHaveBeenCalledWith(context);
      expect(loggerService.logInstance).toBe(mockDebugInstance);
    });
  });

  describe('staticLog', () => {
    test('should log a variable with default depth', () => {
      const variable = { key: 'value' };
      const contextName = 'static-context';

      LoggerService.staticLog(variable, contextName);

      expect(debug).toHaveBeenCalledWith(contextName);
      expect(util.inspect).toHaveBeenCalledWith(variable, { depth: 100, colors: true });
      expect(mockDebugInstance).toHaveBeenCalledWith('inspected-output');
    });

    test('should log a variable with custom depth', () => {
      const variable = { key: 'value' };
      const contextName = 'static-context';
      const customDepth = 5;

      LoggerService.staticLog(variable, contextName, customDepth);

      expect(debug).toHaveBeenCalledWith(contextName);
      expect(util.inspect).toHaveBeenCalledWith(variable, { depth: customDepth, colors: true });
      expect(mockDebugInstance).toHaveBeenCalledWith('inspected-output');
    });
  });

  describe('log', () => {
    test('should log a variable with default depth', () => {
      const variable = { key: 'value' };

      loggerService.log(variable);

      expect(util.inspect).toHaveBeenCalledWith(variable, { depth: 100, colors: true });
      expect(mockDebugInstance).toHaveBeenCalledWith('inspected-output');
    });

    test('should log a variable with custom depth', () => {
      const variable = { key: 'value' };
      const customDepth = 5;

      loggerService.log(variable, customDepth);

      expect(util.inspect).toHaveBeenCalledWith(variable, { depth: customDepth, colors: true });
      expect(mockDebugInstance).toHaveBeenCalledWith('inspected-output');
    });
  });

  describe('error', () => {
    test('should log an error message and variable with default depth', () => {
      const message = 'Error message';
      const variable = { error: 'details' };

      loggerService.error(message, variable);

      expect(util.inspect).toHaveBeenCalledWith(variable, { depth: 100, colors: true });
      expect(mockDebugInstance).toHaveBeenCalledWith('inspected-output');
    });

    test('should log an error message and variable with custom depth', () => {
      const message = 'Error message';
      const variable = { error: 'details' };
      const customDepth = 5;

      loggerService.error(message, variable, customDepth);

      expect(util.inspect).toHaveBeenCalledWith(variable, { depth: customDepth, colors: true });
      expect(mockDebugInstance).toHaveBeenCalledWith('inspected-output');
    });
  });
});
