/**
 * saucedemo.com publishes these accounts on its own login page, so they are not secrets.
 * Environment variables override them when the suite points at another environment.
 */
const password = process.env.SAUCE_PASSWORD || 'secret_sauce';

export interface User {
  username: string;
  password: string;
}

export const users = {
  standard: { username: process.env.SAUCE_USERNAME || 'standard_user', password },
  lockedOut: { username: 'locked_out_user', password },
} satisfies Record<string, User>;
