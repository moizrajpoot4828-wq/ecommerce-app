// src/app/products/page.tsx
import React from "react";

const ProductsPage = () => {
  const products = [
    { id: 1, name: "cars", price: 1000 },
    { id: 2, name: "Sport car", price: 2500 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <ul className="space-y-2">
        {products.map((product) => (
          <li
            key={product.id}
            className="p-4 border rounded-lg shadow-sm bg-white"
          >
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-600">Price: Rs {product.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsPage; // ✅ Ab yeh ek React Component hai

