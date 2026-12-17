import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBFH0BVgRKJs0JLeF8_ntvst5i8aAmWOK4",
  authDomain: "agung-trail.firebaseapp.com",
  databaseURL: "https://agung-trail-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "agung-trail",
  storageBucket: "agung-trail.firebasestorage.app",
  messagingSenderId: "100687667790",
  appId: "1:100687667790:web:ad575021f4b1c09285191f"
};


export const db = getDatabase(initializeApp(firebaseConfig));