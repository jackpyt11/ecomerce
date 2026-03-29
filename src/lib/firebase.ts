import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBD6eBZAQlQ_peLQtJiH3nfn8m2tcVtJis",
  authDomain: "jononi-mart.firebaseapp.com",
  projectId: "jononi-mart",
  storageBucket: "jononi-mart.firebasestorage.app",
  messagingSenderId: "1005303377786",
  appId: "1:1005303377786:web:5171b2741123638738f0c3",
  measurementId: "G-ZY61LBLQM5",
  databaseURL: "https://jononi-mart-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);
const rtdb = getDatabase(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, rtdb, auth, storage };
