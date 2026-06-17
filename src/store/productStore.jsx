import React, { createContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([
    { id: '1', name: 'Mahsulot 1', price: '$10', image: 'https://via.placeholder.com/80' },
    { id: '2', name: 'Mahsulot 2', price: '$20', image: 'https://via.placeholder.com/80' },
    { id: '3', name: 'Mahsulot 3', price: '$30', image: 'https://via.placeholder.com/80' },
  ]);

  // Load from localStorage on mount (override defaults if present)
  useEffect(() => {
    const stored = localStorage.getItem('adminProducts');
    if (stored) {
      setProducts(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('adminProducts', JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    setProducts((prev) => [...prev, { ...product, id: Date.now().toString() }]);
  };

  const updateProduct = (id, updated) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContext;
