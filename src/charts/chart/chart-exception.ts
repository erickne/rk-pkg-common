export class ChartException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CustomException";
    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ChartException);
    }
  }
}
