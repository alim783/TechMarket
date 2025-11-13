import React from 'react';
import type { Product } from '../types';
import styles from '../styles/ProductModal.module.css';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  onClose,
  product,
  onAddToCart
}) => {
  if (!product) return null;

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

  const handleAddToCart = () => {
    onAddToCart(product);
    onClose();
  };

  return (
    <>
      <div 
        className={`overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      />

      <div className={`${styles.productModal} ${isOpen ? styles.active : ''}`}>
        <div className={styles.modalContent}>
          <div className={styles.modalHeader}>
            <h2 className={styles.modalTitle}>Детали товара</h2>
            <button className={styles.closeModal} onClick={onClose}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className={styles.modalBody}>
            <div className={styles.modalImage}>
              <img src={product.thumbnail} alt={product.title} />
            </div>
            <div className={styles.modalDetails}>
              <h3 className={styles.modalProductTitle}>{product.title}</h3>
              <p className={styles.modalProductDescription}>{product.description}</p>
              <div className={styles.modalProductPrice}>${product.price}</div>
              <div className={styles.modalProductRating}>
                {generateStarRating(product.rating)}
                <span>{product.rating} ({product.stock} в наличии)</span>
              </div>
              
              <div className={styles.modalProductInfo}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Бренд</span>
                  <span className={styles.infoValue}>{product.brand || 'Не указано'}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Категория</span>
                  <span className={styles.infoValue}>{product.category || 'Не указано'}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Скидка</span>
                  <span className={styles.infoValue}>{product.discountPercentage || 0}%</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Артикул</span>
                  <span className={styles.infoValue}>#{product.id}</span>
                </div>
              </div>
              
              <div className={styles.modalActions}>
                <button className={styles.modalAddToCartBtn} onClick={handleAddToCart}>
                  <i className="fas fa-shopping-cart"></i> Добавить в корзину
                </button>
                <button className={styles.modalCloseBtn} onClick={onClose}>
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductModal;