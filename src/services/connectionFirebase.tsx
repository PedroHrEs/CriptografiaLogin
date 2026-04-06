import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDASIB6OdmzRIqWXV21Nstq7sgiw2f_D1g",
  authDomain: "criptografialogin.firebaseapp.com",
  projectId: "criptografialogin",
  storageBucket: "criptografialogin.firebasestorage.app",
  messagingSenderId: "243500509550",
  appId: "1:243500509550:web:daeeee47dfef1f1880b97f"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
export const storage = getStorage(app);

export default app;
