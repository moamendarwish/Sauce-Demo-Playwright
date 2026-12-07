# Authentication Test Plan

## Application Overview

Swag Labs is only usable after signing in. Pages behind the login redirect anonymous visitors.

## Test Scenarios

**File:** `tests/auth/login.spec.ts`. Every scenario starts signed out.

### 1.1 Standard user can sign in `@smoke`

1. Sign in with the standard user.
   - expect: the inventory page opens with the title "Products"

### 1.2 Rejected sign-in (data-driven)

Cases: no credentials, no password, wrong password, locked-out user.

1. Submit the login form with the case's credentials.
   - expect: the matching error message is shown
   - expect: the user stays on the login page

### 1.3 Protected pages require a session (data-driven)

1. Open `/inventory.html` or `/cart.html` while signed out.
   - expect: redirect to the login page with an access error

### 1.4 User can log out

1. Sign in, open the menu, choose "Logout".
   - expect: the login button is visible again
   - expect: the inventory page is no longer reachable
