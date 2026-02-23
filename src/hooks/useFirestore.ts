import { useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

interface Product {
  id: string;
  name: string;
  price: number;
}

interface BasketItem {
  product: Product;
  quantity: number;
}

export const useSaveBasket = (items: BasketItem[]) => {
  useEffect(() => {
    const saveToFirestore = async () => {
      try {
        await setDoc(doc(db, 'baskets', 'current'), {
          items: items.map(item => ({
            productId: item.product.id,
            productName: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
          })),
          updatedAt: new Date().toISOString(),
        });
      } catch (error) {
        console.error('Error saving basket:', error);
      }
    };

    saveToFirestore();
  }, [items]);
};