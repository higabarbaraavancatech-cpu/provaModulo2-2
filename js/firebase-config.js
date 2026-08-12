import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDSNxyOTF880szFMVk8WntWKwu9cnIZxow",
    authDomain: "provamodulo2-db002.firebaseapp.com",
    projectId: "provamodulo2-db002",
    storageBucket: "provamodulo2-db002.firebasestorage.app",
    messagingSenderId: "293373925667",
    appId: "1:293373925667:web:22a0015faf84774afa1496"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);