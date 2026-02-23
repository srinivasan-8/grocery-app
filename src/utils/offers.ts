// src/utils/offers.ts
import { BasketItem, OfferResult } from '../types';

/**
 * Calculate all special offers applied to the basket.
 * Offers:
 *  1. Buy 1 Cheese, get 2nd Cheese free (2-for-1)
 *  2. Buy 1 Soup, get Bread at half price
 *  3. Get a third off Butter
 */
export function calculateOffers(items: BasketItem[]): OfferResult[] {
  const offers: OfferResult[] = [];

  const getItem = (id: string) => items.find((i) => i.product.id === id);

  // Offer 1: Buy a Cheese, get a second Cheese free (2-for-1)
  const cheese = getItem('cheese');
  if (cheese && cheese.quantity >= 2) {
    const freeCheeses = Math.floor(cheese.quantity / 2);
    const saving = freeCheeses * cheese.product.price;
    offers.push({
      offerName: `Cheese 2-for-1 (x${freeCheeses} free)`,
      saving,
    });
  }

  // Offer 2: Buy a Soup, get Bread at half price
  const soup = getItem('soup');
  const bread = getItem('bread');
  if (soup && bread) {
    const discountedBreads = Math.min(soup.quantity, bread.quantity);
    const saving = discountedBreads * Math.floor(bread.product.price / 2);
    if (saving > 0) {
      offers.push({
        offerName: `Half-price Bread with Soup (x${discountedBreads})`,
        saving,
      });
    }
  }

  // Offer 3: Third off Butter
  const butter = getItem('butter');
  if (butter) {
    const saving = Math.floor((butter.quantity * butter.product.price) / 3);
    if (saving > 0) {
      offers.push({
        offerName: `1/3 off Butter (x${butter.quantity})`,
        saving,
      });
    }
  }

  return offers;
}

export function formatPrice(pence: number): string {
  if (pence >= 100) {
    return `£${(pence / 100).toFixed(2)}`;
  }
  return `${pence}p`;
}
