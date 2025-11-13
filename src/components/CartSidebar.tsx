import React from 'react';
import type { CartItem } from '../types';
import styles from '../styles/CartSidebar.module.css';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onCheckout: () => void;
  totalPrice: number;
}

const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  totalPrice
}) => {
  const handleIncreaseQuantity = (productId: number, currentQuantity: number) => {
    onUpdateQuantity(productId, currentQuantity + 1);
  };

  const handleDecreaseQuantity = (productId: number, currentQuantity: number) => {
    onUpdateQuantity(productId, currentQuantity - 1);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className={`${styles.cartSidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.cartHeader}>
          <h2 className={styles.cartTitle}>
            <i className="fas fa-shopping-cart"></i> Корзина
          </h2>
          <button className={styles.closeCart} onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className={styles.cartContent}>
          <div className={styles.cartItems}>
            {cart.length === 0 ? (
              <div className={styles.cartEmpty}>
                <i className="fas fa-shopping-cart"></i>
                <p>Ваша корзина пуста</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <img 
                    src={item.thumbnail} 
                    alt={item.title} 
                    className={styles.cartItemImage} 
                  />
                  <div className={styles.cartItemDetails}>
                    <h4 className={styles.cartItemTitle}>{item.title}</h4>
                    <div className={styles.cartItemPrice}>
                      ${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <div className={styles.cartItemControls}>
                      <button 
                        className={styles.quantityBtn}
                        onClick={() => handleDecreaseQuantity(item.id, item.quantity)}
                      >
                        -
                      </button>
                      <span className={styles.itemQuantity}>{item.quantity}</span>
                      <button 
                        className={styles.quantityBtn}
                        onClick={() => handleIncreaseQuantity(item.id, item.quantity)}
                      >
                        +
                      </button>
                      <button 
                        className={styles.removeItem}
                        onClick={() => onRemoveItem(item.id)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {cart.length > 0 && (
          <div className={styles.cartFooter}>
            <div className={styles.cartTotal}>
              <span>Итого:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className={styles.checkoutBtn} onClick={onCheckout}>
              <i className="fas fa-check"></i> Оформить заказ
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;