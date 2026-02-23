import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAHpyrb7ssnClF7_SbyRGElcCsK2cTEPwc",
  authDomain: "grocery-app-24862.firebaseapp.com",
  projectId: "grocery-app-24862",
  storageBucket: "grocery-app-24862.firebasestorage.app",
  messagingSenderId: "637328062445",
  appId: "1:637328062445:web:28980a189681d83dc999e4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);