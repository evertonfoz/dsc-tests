export class UserLookupFailedException extends Error {
  constructor(cause?: unknown) {
    super('Login could not be completed.', { cause });
    this.name = 'UserLookupFailedException';
  }
}
