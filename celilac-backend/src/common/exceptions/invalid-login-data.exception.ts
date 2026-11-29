export class InvalidLoginDataException extends Error {
  constructor() {
    super('Invalid login data.');
    this.name = 'InvalidLoginDataException';
  }
}
