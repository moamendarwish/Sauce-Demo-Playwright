# Cart Test Plan

## Application Overview

Products can be added to and removed from the cart. The header badge shows the item count.

## Test Scenarios

**Seed:** `tests/seed.spec.ts`
**File:** `tests/cart/cart.spec.ts`

### 3.1 Added product appears in the cart `@smoke`

1. Add a product and open the cart.
   - expect: the product is listed with its price and quantity 1

### 3.2 Badge follows the number of items

1. Add two products.
   - expect: the badge shows 2
2. Remove one from the inventory.
   - expect: the badge shows 1
3. Remove the other.
   - expect: no badge

### 3.3 Remove from the cart page

1. Add two products, open the cart, remove one.
   - expect: only the other product remains

### 3.4 Add from the product page

1. Open a product and add it.
   - expect: the badge shows 1 and the cart lists the product

### 3.5 Cart survives navigation and reload

1. Add a product, open the cart, reload, continue shopping.
   - expect: the product is still in the cart and the badge shows 1
