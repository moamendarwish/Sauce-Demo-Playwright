# Inventory Test Plan

## Application Overview

The inventory lists six products, which can be sorted and opened for details.

## Test Scenarios

**Seed:** `tests/seed.spec.ts`
**File:** `tests/inventory/inventory.spec.ts`

### 2.1 Catalogue shows every product `@smoke`

1. Open the inventory.
   - expect: product names and prices match the test data, in A to Z order

### 2.2 Sorting (data-driven)

Cases: name A to Z, name Z to A, price low to high, price high to low.

1. Pick the sort option.
   - expect: products appear in the order defined by the test data

### 2.3 Product details

1. Open a product from the list.
   - expect: its name, description and price match the test data
