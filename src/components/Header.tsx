import React from 'react';
import type { User } from '../types';
import styles from '../styles/Header.module.css';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearch: () => void;
  onCartClick: () => void;
  onAuthClick: () => void;
  user: User | null;
  cartCount: number;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onSearch,
  onCartClick,
  onAuthClick,
  user,
  cartCount,
  onLogout
}) => {
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🛒</span>
            TechMarket
          </div>
          
          <form className={styles.searchBar} onSubmit={handleSearchSubmit}>
            <input 
              type="text" 
              className={styles.searchInput} 
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <button type="submit" className={styles.searchBtn}>
              Найти
            </button>
          </form>
          
          <div className={styles.headerActions}>
            <div id="user-section">
              {user ? (
                <div className={styles.userInfo}>
                  <div className={styles.userAvatar}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span>{user.name}</span>
                  <button className={styles.authBtn} onClick={onLogout}>
                    <i className="fas fa-sign-out-alt"></i>
                    Выйти
                  </button>
                </div>
              ) : (
                <button className={styles.authBtn} onClick={onAuthClick}>
                  <i className="fas fa-user"></i>
                  Войти
                </button>
              )}
            </div>
            
            <button className={styles.cartBtn} onClick={onCartClick}>
              <i className="fas fa-shopping-cart"></i>
              Корзина
              <span className={styles.cartCount}>{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;