import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyD7Zax37Wm8pV_oMmluz0T5OTv564tQQ3Y",
  authDomain: "neon-store-1999.firebaseapp.com",
  databaseURL: "https://neon-store-1999-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "neon-store-1999",
  storageBucket: "neon-store-1999.firebasestorage.app",
  messagingSenderId: "99121514017",
  appId: "1:99121514017:web:7669bb82ed03bcb1044560"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
