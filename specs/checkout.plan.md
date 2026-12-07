# Checkout Test Plan

## Application Overview

Checkout collects customer details, shows an order overview with tax, then confirms the order.

## Test Scenarios

**Seed:** `tests/seed.spec.ts`
**File:** `tests/checkout/checkout.spec.ts`. Every scenario starts with two products in the cart.

### 4.1 Complete an order `@smoke`

1. Check out, enter customer details, continue, finish.
   - expect: "Thank you for your order!" and an empty cart

### 4.2 Required customer details (data-driven)

Cases: missing first name, last name, postal code.

1. Continue with one field empty.
   - expect: the matching error and no progress to the overview

### 4.3 Order totals are correct

1. Reach the overview.
   - expect: item total equals the sum of product prices
   - expect: tax is 8% of the item total and the total is their sum
