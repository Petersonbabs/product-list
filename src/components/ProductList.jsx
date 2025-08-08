import React from "react";
import ProductCard from "./ProductCard";


export default function ProductList({ products, onViewProduct }) {
  if (products.length === 0)
    return <p className="empty">No products found.</p>;

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onView={() => onViewProduct(product.id)}
        />
      ))}
    </div>
  );
}
