import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBZqxfphDuGdhLZxxLHRQdTT4Li5-jvb0U",
  authDomain: "smart-tutor-system-cc28b.firebaseapp.com",
  projectId: "smart-tutor-system-cc28b",
  storageBucket: "smart-tutor-system-cc28b.firebasestorage.app",
  messagingSenderId: "1089636849357",
  appId: "1:1089636849357:web:6c0496225b50cc73b3bb84",
  measurementId: "G-CT4JYXNDKW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export only what you use
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

