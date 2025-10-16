import React from 'react';

const suggestions = [
  { id: 1, title: 'Adidas Ultraboost', image: 'https://picsum.photos/id/110/300/200' },
  { id: 2, title: 'Puma Running Pro', image: 'https://picsum.photos/id/120/300/200' },
  { id: 3, title: 'Reebok Floatride', image: 'https://picsum.photos/id/130/300/200' },
];

const Suggestions = () => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">You May Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {suggestions.map((product) => (
          <div key={product.id} className="border rounded p-3 hover:shadow transition">
            <img src={product.image} alt={product.title} className="w-full rounded mb-2" />
            <p className="font-medium text-center">{product.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suggestions;
