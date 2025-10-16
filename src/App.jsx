import React, { Suspense, lazy } from 'react';

const ProductDetails = lazy(() => import('./components/ProductDetails'));
const Reviews = lazy(() => import('./components/Reviews'));
const Suggestions = lazy(() => import('./components/Suggestions'));

function App() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-600">🛍️ Product Page</h1>

      <Suspense fallback={<div className="text-center">Loading Product Details...</div>}>
        <ProductDetails />
      </Suspense>

      <Suspense fallback={<div className="text-center">Loading Reviews...</div>}>
        <Reviews />
      </Suspense>

      <Suspense fallback={<div className="text-center">Loading Suggestions...</div>}>
        <Suggestions />
      </Suspense>
    </div>
  );
}

export default App;
