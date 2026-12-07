import { checkoutErrors } from './messages';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const customer: Customer = { firstName: 'Jane', lastName: 'Doe', postalCode: '12345' };

export const TAX_RATE = 0.08;

export const incompleteCustomers: { missing: string; customer: Customer; error: string }[] = [
  {
    missing: 'first name',
    customer: { ...customer, firstName: '' },
    error: checkoutErrors.firstNameRequired,
  },
  {
    missing: 'last name',
    customer: { ...customer, lastName: '' },
    error: checkoutErrors.lastNameRequired,
  },
  {
    missing: 'postal code',
    customer: { ...customer, postalCode: '' },
    error: checkoutErrors.postalCodeRequired,
  },
];
