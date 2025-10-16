import React from 'react';

const ProductDetails = () => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-4">Nike Air Max 2025</h2>
      <img
        src="https://picsum.photos/id/100/600/300"
        alt="Product"
        className="w-full h-auto rounded mb-4"
      />
      <p className="text-gray-700 mb-2">
        Experience unmatched comfort and futuristic style with the new Nike Air Max 2025. Built for performance and designed to turn heads.
      </p>
      <p className="text-xl font-bold text-green-600">$199.99</p>
    </div>
  );
};

export default ProductDetails;
