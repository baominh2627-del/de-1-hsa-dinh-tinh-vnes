import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import {
  getDatabase, ref, push, set, update, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDbrBpCWSEJ8InhXTqCEYm2h6oAmEK0Wj8",
  authDomain: "bmstudy-vn.firebaseapp.com",
  databaseURL: "https://bmstudy-vn-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "bmstudy-vn",
  storageBucket: "bmstudy-vn.firebasestorage.app",
  messagingSenderId: "906527123011",
  appId: "1:906527123011:web:e7fa3c3c3b9ded7522f2f3",
  measurementId: "G-QRNTF6P01M"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export { db, ref, push, set, update, serverTimestamp };
