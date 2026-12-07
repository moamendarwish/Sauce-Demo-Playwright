import { loginErrors } from './messages';
import { users, type User } from './users';

export const rejectedLogins: { scenario: string; user: User; error: string }[] = [
  {
    scenario: 'no credentials',
    user: { username: '', password: '' },
    error: loginErrors.usernameRequired,
  },
  {
    scenario: 'no password',
    user: { username: users.standard.username, password: '' },
    error: loginErrors.passwordRequired,
  },
  {
    scenario: 'wrong password',
    user: { username: users.standard.username, password: 'wrong_password' },
    error: loginErrors.badCredentials,
  },
  { scenario: 'locked-out user', user: users.lockedOut, error: loginErrors.lockedOut },
];
