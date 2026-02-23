import React from 'react';
import ProductList from './components/ProductList';
import Basket from './components/Basket';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-green-700 text-white py-6 text-center shadow-md">
        <h1 className="text-3xl font-bold">🛒 Grocery Shop</h1>
        <p className="text-green-200 mt-1 text-sm">Special offers applied automatically</p>
      </header>
      <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <ProductList />
        <Basket />
      </main>
    </div>
  );
}

export default App;
