import React from 'react';
import SkeletonCard from './SkeletonCard';
import './ProductListSkeleton.css';

const ProductListSkeleton = ({ count = 6 }) => {
  return (
    <div className="product-list-skeleton">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

export default ProductListSkeleton;
