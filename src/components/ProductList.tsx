import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';
import styles from '../styles/ProductList.module.css';

interface ProductListProps {
  products: Product[];
  currentPage: number;
  itemsPerPage: number;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  currentPage,
  itemsPerPage,
  onProductClick,
  onAddToCart
}) => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const productsToRender = products.slice(startIndex, endIndex);

  if (productsToRender.length === 0) {
    return (
      <div className={styles.productsGrid}>
        <p className={styles.noProducts}>
          Товары не найдены. Попробуйте изменить критерии поиска.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.productsGrid}>
      {productsToRender.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onProductClick={onProductClick}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductList;