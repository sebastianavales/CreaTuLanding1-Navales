import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCFk3B8BSoEfDD62rTZXkKEzpnLmGNAQTg",
  authDomain: "tienda-variedades-db.firebaseapp.com",
  projectId: "tienda-variedades-db",
  storageBucket: "tienda-variedades-db.firebasestorage.app",
  messagingSenderId: "869382091723",
  appId: "1:869382091723:web:76ebbd6b13fca364517c4e"
};

export const app = initializeApp(firebaseConfig);