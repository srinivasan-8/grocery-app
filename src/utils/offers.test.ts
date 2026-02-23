import { calculateOffers, formatPrice } from './offers';
interface Product {
  id: string;
  name: string;
  price: number;
}

interface BasketItem {
  product: Product;
  quantity: number;
}

const makeItem = (id: string, name: string, price: number, quantity: number): BasketItem => ({
  product: { id, name, price },
  quantity,
});

describe('formatPrice', () => {
  test('formats pence under 100', () => {
    expect(formatPrice(50)).toBe('50p');
  });

  test('formats pounds over 100', () => {
    expect(formatPrice(110)).toBe('£1.10');
  });
});

describe('calculateOffers', () => {
  test('no offers when basket is empty', () => {
    expect(calculateOffers([])).toHaveLength(0);
  });

  test('cheese 2-for-1 offer applied', () => {
    const items = [makeItem('cheese', 'Cheese', 90, 2)];
    const offers = calculateOffers(items);
    expect(offers[0].offerName).toContain('Cheese');
    expect(offers[0].saving).toBe(90);
  });

  test('no cheese offer for only 1 cheese', () => {
    const items = [makeItem('cheese', 'Cheese', 90, 1)];
    expect(calculateOffers(items)).toHaveLength(0);
  });

  test('half price bread with soup', () => {
    const items = [
      makeItem('soup', 'Soup', 60, 1),
      makeItem('bread', 'Bread', 110, 1),
    ];
    const offers = calculateOffers(items);
    expect(offers[0].offerName).toContain('Bread');
    expect(offers[0].saving).toBe(55);
  });

  test('no bread discount without soup', () => {
    const items = [makeItem('bread', 'Bread', 110, 1)];
    expect(calculateOffers(items)).toHaveLength(0);
  });

  test('third off butter', () => {
    const items = [makeItem('butter', 'Butter', 120, 1)];
    const offers = calculateOffers(items);
    expect(offers[0].offerName).toContain('Butter');
    expect(offers[0].saving).toBe(40);
  });

  test('multiple offers applied together', () => {
    const items = [
      makeItem('cheese', 'Cheese', 90, 2),
      makeItem('soup', 'Soup', 60, 1),
      makeItem('bread', 'Bread', 110, 1),
      makeItem('butter', 'Butter', 120, 1),
    ];
    const offers = calculateOffers(items);
    expect(offers).toHaveLength(3);
  });
});