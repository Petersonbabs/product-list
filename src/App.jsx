import React, { useState } from "react";
import "./styles/App.css";
import { products as mockProducts } from "./data/products";
import FilterBar from "./components/FilterBar";
import ProductList from "./components/ProductList";
import ProductModal from "./components/ProductModal";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [...new Set(mockProducts.map((p) => p.category))];

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory
      ? product.category === selectedCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  const openProduct = (id) => setSelectedProduct(id);
  const closeModal = () => setSelectedProduct(null);

  const productToView = mockProducts.find((p) => p.id === selectedProduct) || null;

  return (
    <div className="app">
      <h1>Product Catalog</h1>
      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <ProductList products={filteredProducts} onViewProduct={openProduct} />
      <ProductModal product={productToView} onClose={closeModal} />
    </div>
  );
}
