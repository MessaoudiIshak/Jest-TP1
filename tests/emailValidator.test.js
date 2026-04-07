const { isValidEmail, getDomain } = require('../src/emailValidator');
describe('isValidEmail', () => {
  describe('valid emails', () => {
    test.each([
      ['alice@gmail.com', true],
      ['alice.martin@company.co.uk', true],
      ['user+tag@domain.org', true],
      ['alice@sous.domaine.fr', true],
    ])('%s → %s', (email, expected) => {
      expect(isValidEmail(email)).toBe(expected);
    });
  });

  describe('invalid emails', () => {
    test.each([
      ['alice-no-at-sign', false],
      ['@nodomain.com', false],
      ['alice@', false],
      ['alice @gmail.com ', false],
      ['alice@gmail.c', false],
      ['alice@gmail.toolongext', false],
      [null, false],
      [undefined, false],
    ])('%s → %s', (email, expected) => {
      expect(isValidEmail(email)).toBe(expected);
    });
  });
});

describe('getDomain', () => {
  it('extracts domain from valid email (alice@gmail.com)', () => {
    expect(getDomain('alice@gmail.com')).toBe('gmail.com');
  });

  it('extracts domain from valid email (bob@company.co.uk)', () => {
    expect(getDomain('bob@company.co.uk')).toBe('company.co.uk');
  });

  it('throws on invalid email (invalide)', () => {
    expect(() => getDomain('invalide')).toThrow('Email invalide');
  });

  it('throws on invalid email (@invalid)', () => {
    expect(() => getDomain('@invalid')).toThrow('Email invalide');
  });
});