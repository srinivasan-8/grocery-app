import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToBasket, removeFromBasket, clearBasket } from '../store/basketSlice';
import { calculateOffers, formatPrice } from '../utils/offers';
import { useSaveBasket } from '../hooks/useFirestore';

const Basket: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.basket.items);
  useSaveBasket(items);

  const subTotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  );
  const offers = calculateOffers(items);
  const totalSavings = offers.reduce((sum, o) => sum + o.saving, 0);
  const totalAmount = subTotal - totalSavings;

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Basket</h2>
        <p className="text-gray-400 text-center py-10">Your basket is empty. Add some products!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Basket</h2>

      <div className="flex flex-col gap-3 mb-6">
        {items.map(item => (
          <div key={item.product.id} className="bg-gray-50 rounded-xl p-3">
            <div className="flex justify-between mb-2">
              <span className="font-semibold text-gray-800">{item.product.name}</span>
              <span className="text-xs text-gray-400">{formatPrice(item.product.price)} each</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => dispatch(removeFromBasket(item.product.id))}
                className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 font-bold text-lg flex items-center justify-center"
              >
                −
              </button>
              <span className="font-bold w-5 text-center">{item.quantity}</span>
              <button
                onClick={() => dispatch(addToBasket(item.product))}
                className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 font-bold text-lg flex items-center justify-center"
              >
                +
              </button>
              <span className="ml-auto font-semibold">{formatPrice(item.product.price * item.quantity)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4 flex flex-col gap-2">
        <div className="flex justify-between text-gray-700">
          <span>Sub Total</span>
          <span>{formatPrice(subTotal)}</span>
        </div>

        {offers.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex flex-col gap-2">
            <p className="text-green-800 font-semibold text-sm">Special Offers Applied:</p>
            {offers.map(offer => (
              <div key={offer.offerName} className="flex justify-between text-sm text-gray-600">
                <span>{offer.offerName}</span>
                <span className="text-green-600 font-semibold">− {formatPrice(offer.saving)}</span>
              </div>
            ))}
            <div className="flex justify-between font-semibold border-t border-green-200 pt-2">
              <span>Total Savings</span>
              <span className="text-green-600">− {formatPrice(totalSavings)}</span>
            </div>
          </div>
        )}

        <div className="flex justify-between text-lg font-bold border-t pt-3 mt-1">
          <span>Total to Pay</span>
          <span>{formatPrice(totalAmount)}</span>
        </div>
      </div>

      <button
        onClick={() => dispatch(clearBasket())}
        className="mt-4 w-full py-2 bg-red-100 hover:bg-red-200 text-red-700 font-semibold rounded-xl transition"
      >
        Clear Basket
      </button>
    </div>
  );
};

export default Basket;
