import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCl0xpcVOUiQgPmXdSEnEvi6lzv0eWom7Q",
  authDomain: "techshop-2eb4d.firebaseapp.com",
  projectId: "techshop-2eb4d",
  storageBucket: "techshop-2eb4d.firebasestorage.app",
  messagingSenderId: "290570150607",
  appId: "1:290570150607:web:8d0b5a7132e5994b298dba"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);