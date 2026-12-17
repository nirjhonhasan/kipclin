// An error with an HTTP status. The error handler in app.ts sends it to the user.
export class AppError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
