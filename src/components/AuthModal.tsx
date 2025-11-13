import React, { useState } from 'react';
import styles from '../styles/AuthModal.module.css';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (name: string, email: string, password: string) => Promise<void>;
}

const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  onRegister
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirm, setRegisterConfirm] = useState('');
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoginError('');
    
    try {
      await onLogin(loginEmail, loginPassword);
      handleClose();
    } catch (error: any) {
      setLoginError(error.message || 'Ошибка при входе');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setRegisterError('');

    if (registerPassword !== registerConfirm) {
      setRegisterError('Пароли не совпадают');
      setLoading(false);
      return;
    }

    try {
      await onRegister(registerName, registerEmail, registerPassword);
      handleClose();
    } catch (error: any) {
      setRegisterError(error.message || 'Ошибка при регистрации');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setLoginEmail('');
    setLoginPassword('');
    setRegisterName('');
    setRegisterEmail('');
    setRegisterPassword('');
    setRegisterConfirm('');
    setLoginError('');
    setRegisterError('');
    setActiveTab('login');
    onClose();
  };

  const switchTab = (tab: 'login' | 'register') => {
    setActiveTab(tab);
    setLoginError('');
    setRegisterError('');
  };

  return (
    <>
      <div 
        className={`overlay ${isOpen ? 'active' : ''}`} 
        onClick={handleClose}
      />

      <div className={`${styles.authModal} ${isOpen ? styles.active : ''}`}>
        <div className={styles.authContent}>
          <div className={styles.authHeader}>
            <h2 className={styles.authTitle}>Авторизация</h2>
            <button className={styles.closeAuth} onClick={handleClose}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className={styles.authBody}>
            <div className={styles.authTabs}>
              <div 
                className={`${styles.authTab} ${activeTab === 'login' ? styles.active : ''}`}
                onClick={() => switchTab('login')}
              >
                Вход
              </div>
              <div 
                className={`${styles.authTab} ${activeTab === 'register' ? styles.active : ''}`}
                onClick={() => switchTab('register')}
              >
                Регистрация
              </div>
            </div>
            
            <form 
              className={`${styles.authForm} ${activeTab === 'login' ? styles.active : ''}`}
              onSubmit={handleLogin}
            >
              <div className={styles.formGroup}>
                <label htmlFor="login-email">Email</label>
                <input 
                  type="email" 
                  id="login-email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="login-password">Пароль</label>
                <input 
                  type="password" 
                  id="login-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required 
                />
              </div>
              <button 
                type="submit" 
                className={styles.authSubmit}
                disabled={loading}
              >
                {loading ? 'Загрузка...' : 'Войти'}
              </button>
              {loginError && (
                <div className={styles.authError}>{loginError}</div>
              )}
            </form>
            
            <form 
              className={`${styles.authForm} ${activeTab === 'register' ? styles.active : ''}`}
              onSubmit={handleRegister}
            >
              <div className={styles.formGroup}>
                <label htmlFor="register-name">Имя</label>
                <input 
                  type="text" 
                  id="register-name"
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="register-email">Email</label>
                <input 
                  type="email" 
                  id="register-email"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="register-password">Пароль</label>
                <input 
                  type="password" 
                  id="register-password"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="register-confirm">Подтверждение пароля</label>
                <input 
                  type="password" 
                  id="register-confirm"
                  value={registerConfirm}
                  onChange={(e) => setRegisterConfirm(e.target.value)}
                  required 
                />
              </div>
              <button 
                type="submit" 
                className={styles.authSubmit}
                disabled={loading}
              >
                {loading ? 'Загрузка...' : 'Зарегистрироваться'}
              </button>
              {registerError && (
                <div className={styles.authError}>{registerError}</div>
              )}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;