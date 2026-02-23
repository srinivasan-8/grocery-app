// src/types/index.ts

export interface Product {
  id: string;
  name: string;
  price: number; // in pence
}

export interface BasketItem {
  product: Product;
  quantity: number;
}

export interface OfferResult {
  offerName: string;
  saving: number; // in pence
}

export interface BillSummary {
  subTotal: number;
  offers: OfferResult[];
  totalSavings: number;
  totalAmount: number;
}
