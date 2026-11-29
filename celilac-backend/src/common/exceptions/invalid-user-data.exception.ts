export class InvalidUserDataException extends Error {
  constructor() {
    super('Invalid user data.');
    this.name = 'InvalidUserDataException';
  }
}
