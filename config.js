import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, get, child } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyD9fyms0pVRV2avqm2Y_FZ0fETQ8r7LMzY",
  authDomain: "urvi-32eb8.firebaseapp.com",
  databaseURL: "https://urvi-32eb8-default-rtdb.firebaseio.com",
  projectId: "urvi-32eb8",
  storageBucket: "urvi-32eb8.firebasestorage.app",
  messagingSenderId: "386872435945",
  appId: "1:386872435945:web:f9a5f7ee27d83c61577c78",
  measurementId: "G-9FED51DR6C"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, set, get, child };