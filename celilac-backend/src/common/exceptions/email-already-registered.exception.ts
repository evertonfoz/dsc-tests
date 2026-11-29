export class EmailAlreadyRegisteredException extends Error {
  constructor() {
    super('Email already registered.');
    this.name = 'EmailAlreadyRegisteredException';
  }
}
