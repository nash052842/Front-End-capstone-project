import React from "react";

export default function ProductCard({ product }) {
  return (
    <div
      className="bg-white p-4 rounded-xl shadow-md 
                 hover:shadow-xl transition duration-200"
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />
      <h2 className="text-lg font-bold text-green-700">{product.name}</h2>
      <p className="text-gray-600 text-sm">{product.description}</p>
      <p className="mt-3 font-semibold text-green-800">
        Qty: {product.qty}
      </p>
    </div>
  );
}
