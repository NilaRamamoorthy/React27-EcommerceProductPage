import React from 'react';

const Reviews = () => {
  const reviews = [
    { name: 'Alice', comment: 'Super comfortable and stylish!' },
    { name: 'Bob', comment: 'Worth every penny. Highly recommend!' },
    { name: 'Sara', comment: 'Great cushioning and support.' },
  ];

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Customer Reviews</h2>
      <ul className="space-y-3">
        {reviews.map((review, idx) => (
          <li key={idx} className="border-b pb-2">
            <p className="font-medium">{review.name}</p>
            <p className="text-gray-600">{review.comment}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Reviews;
