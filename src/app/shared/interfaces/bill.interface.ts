import { ECurrency } from '../enums/currency.enum';

export interface IBill {
  id: number;
  number: string;
  balance: number;
  currency: ECurrency;
}