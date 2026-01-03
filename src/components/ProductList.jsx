import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductListSkeleton from './ProductListSkeleton';
import productsData from '../data/products.json';
import './ProductList.css';

const ProductList = ({ onAddToCart, searchQuery }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data from an API
    setTimeout(() => {
      setProducts(productsData);
      setLoading(false);
    }, 1500); // 1.5 second delay
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <ProductListSkeleton />;
  }

  return (
    <div className="product-list">
      {filteredProducts.length > 0 ? (
        filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
};

export default ProductList;
