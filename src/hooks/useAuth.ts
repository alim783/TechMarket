import { useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../services/firebase';
import type { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email!,
          name: firebaseUser.displayName || firebaseUser.email!.split('@')[0]
        });
      } else {
        setUser(null);
      }
      setLoading(false);
      setError(null);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Успешный вход обрабатывается в onAuthStateChanged
    } catch (error: any) {
      setError(getFirebaseErrorMessage(error.code));
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(userCredential.user, {
        displayName: name
      });
      
      // Успешная регистрация обрабатывается в onAuthStateChanged
    } catch (error: any) {
      setError(getFirebaseErrorMessage(error.code));
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await signOut(auth);
    } catch (error: any) {
      setError('Ошибка при выходе');
      throw error;
    }
  };

  const getFirebaseErrorMessage = (errorCode: string): string => {
    const errorMessages: { [key: string]: string } = {
      'auth/email-already-in-use': 'Этот email уже используется другим пользователем.',
      'auth/invalid-email': 'Неверный формат email.',
      'auth/operation-not-allowed': 'Операция не разрешена.',
      'auth/weak-password': 'Пароль слишком слабый.',
      'auth/user-disabled': 'Этот пользователь заблокирован.',
      'auth/user-not-found': 'Пользователь с таким email не найден.',
      'auth/wrong-password': 'Неверный пароль.',
      'auth/too-many-requests': 'Слишком много попыток входа. Попробуйте позже.'
    };
    
    return errorMessages[errorCode] || 'Произошла ошибка. Пожалуйста, попробуйте снова.';
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout
  };
};