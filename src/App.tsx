import React, { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartSidebar from './components/CartSidebar';
import ProductModal from './components/ProductModal';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import { useProducts } from './hooks/useProducts';
import { useCart } from './hooks/useCarts';
import { useAuth } from './hooks/useAuth';
import type { Product } from './types';
import './styles/App.css';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentCategory, setCurrentCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const { products, filteredProducts, loading, error, filterProducts } = useProducts();
  const { cart, addToCart, updateItemQuantity, removeFromCart, clearCart, getTotalItems, getTotalPrice } = useCart();
  const { user, login, register, logout } = useAuth();

  const handleSearch = () => {
    filterProducts(searchQuery.toLowerCase(), currentCategory);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setCurrentCategory(category);
    filterProducts(searchQuery.toLowerCase(), category);
    setCurrentPage(1);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Ваша корзина пуста!');
      return;
    }
    alert('Заказ успешно оформлен! Спасибо за покупку!');
    clearCart();
    setIsCartOpen(false);
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <div className="app">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearch={handleSearch}
        onCartClick={() => setIsCartOpen(true)}
        onAuthClick={() => setIsAuthModalOpen(true)}
        user={user}
        cartCount={getTotalItems()}
        onLogout={logout}
      />

      <main className="container">
        <div className="filters">
          <div className="categories">
            <button
              className={`category-btn ${currentCategory === '' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('')}
            >
              Все товары
            </button>
            <button
              className={`category-btn ${currentCategory === 'smartphones' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('smartphones')}
            >
              Смартфоны
            </button>
            <button
              className={`category-btn ${currentCategory === 'laptops' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('laptops')}
            >
              Ноутбуки
            </button>
            <button
              className={`category-btn ${currentCategory === 'fragrances' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('fragrances')}
            >
              Парфюмерия
            </button>
            <button
              className={`category-btn ${currentCategory === 'skincare' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('skincare')}
            >
              Уход за кожей
            </button>
            <button
              className={`category-btn ${currentCategory === 'groceries' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('groceries')}
            >
              Продукты
            </button>
            <button
              className={`category-btn ${currentCategory === 'home-decoration' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('home-decoration')}
            >
              Декор для дома
            </button>
          </div>
          <div className="view-options">
            <span>Товаров на странице:</span>
            <select
              className="items-per-page"
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
            >
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="30">30</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="loader">
            <div className="loader-spinner"></div>
            <p>Загрузка товаров...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <ProductList
          products={filteredProducts}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
        />

        <div className="pagination">
          <button
            className="pagination-btn prev-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Назад
          </button>
          <span className="page-info">
            Страница {currentPage} из {totalPages}
          </span>
          <button
            className="pagination-btn next-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Вперед
          </button>
        </div>
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateItemQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        totalPrice={getTotalPrice()}
      />

      <ProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        product={selectedProduct}
        onAddToCart={handleAddToCart}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={login}
        onRegister={register}
      />
    </div>
  );
};

export default App;