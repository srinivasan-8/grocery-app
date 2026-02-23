import React from 'react';
import { PRODUCTS } from '../data/products';
import { addToBasket } from '../store/basketSlice';
import { useAppDispatch } from '../store/hooks';
import { formatPrice } from '../utils/offers';

const ProductList: React.FC = () => {
  const dispatch = useAppDispatch();

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Products</h2>
      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left text-xs text-gray-500 uppercase py-2">Product</th>
            <th className="text-left text-xs text-gray-500 uppercase py-2">Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {PRODUCTS.map(product => (
            <tr key={product.id} className="border-t">
              <td className="py-3 text-gray-700">{product.name}</td>
              <td className="py-3 text-gray-700">{formatPrice(product.price)}</td>
              <td className="py-3">
                <button
                  onClick={() => dispatch(addToBasket(product))}
                  className="bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition"
                >
                  Add
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
