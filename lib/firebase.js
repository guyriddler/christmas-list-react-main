import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDL_mrweVwdFH8MG0mcY71FFxw7yz6KgIg",
  authDomain: "riddlergiftlist.firebaseapp.com",
  projectId: "riddlergiftlist",
  storageBucket: "riddlergiftlist.firebasestorage.app",
  messagingSenderId: "118796824193",
  appId: "1:118796824193:web:b533cc9f8c215bd814e780",
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { app, db };
