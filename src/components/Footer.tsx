import React from 'react';
import styles from '../styles/Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>О нас</h3>
            <p>
              TechMarket - лучший маркетплейс электроники и не только. 
              Мы предлагаем широкий ассортимент товаров по доступным ценам.
            </p>
          </div>
          <div className={styles.footerSection}>
            <h3>Категории</h3>
            <ul>
              <li><a href="#">Смартфоны</a></li>
              <li><a href="#">Ноутбуки</a></li>
              <li><a href="#">Парфюмерия</a></li>
              <li><a href="#">Уход за кожей</a></li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h3>Контакты</h3>
            <ul>
              <li>Email: info@techmarket.com</li>
              <li>Телефон: +7 (999) 123-45-67</li>
              <li>Адрес: г. Москва, ул. Примерная, д. 123</li>
            </ul>
          </div>
        </div>
        <div className={styles.copyright}>
          &copy; 2023 TechMarket. Все права защищены.
        </div>
      </div>
    </footer>
  );
};

export default Footer;