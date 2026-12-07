import { products, type Product } from './products';

const { backpack, bikeLight, boltShirt, fleeceJacket, onesie, redShirt } = products;

export type SortLabel =
  'Name (A to Z)' | 'Name (Z to A)' | 'Price (low to high)' | 'Price (high to low)';

export const sortCases: { option: SortLabel; expected: Product[] }[] = [
  {
    option: 'Name (A to Z)',
    expected: [backpack, bikeLight, boltShirt, fleeceJacket, onesie, redShirt],
  },
  {
    option: 'Name (Z to A)',
    expected: [redShirt, onesie, fleeceJacket, boltShirt, bikeLight, backpack],
  },
  {
    option: 'Price (low to high)',
    expected: [onesie, bikeLight, boltShirt, redShirt, backpack, fleeceJacket],
  },
  {
    option: 'Price (high to low)',
    expected: [fleeceJacket, backpack, boltShirt, redShirt, bikeLight, onesie],
  },
];
