import bcrypt from 'bcrypt';

const SALT_ROUDS = 10;

export function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUDS);
}

export function comparePassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}
