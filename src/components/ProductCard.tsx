import React from 'react';
import type { Product } from '../types';
import styles from '../styles/ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onProductClick, 
  onAddToCart 
}) => {
  const generateStarRating = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    return (
      <>
        {'★'.repeat(fullStars)}
        {halfStar && '⯨'}
        {'☆'.repeat(emptyStars)}
      </>
    );
  };

  return (
    <div className={styles.productCard}>
      <div className={styles.productImage}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productTitle}>{product.title}</h3>
        <p className={styles.productDescription}>{product.description}</p>
        <div className={styles.productPrice}>${product.price}</div>
        <div className={styles.productRating}>
          {generateStarRating(product.rating)}
          <span>({product.rating})</span>
        </div>
        <div className={styles.productActions}>
          <button 
            className={styles.detailsBtn} 
            onClick={() => onProductClick(product)}
          >
            Подробнее
          </button>
          <button 
            className={styles.addToCartBtn} 
            onClick={() => onAddToCart(product)}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;