/* MANU TOP - recebe as notificações com o site fechado.
   Depois de criar o projeto no Firebase, troque o bloco abaixo pelo mesmo firebaseConfig do index.html. */
importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyBi5phNu_74q7n0E3bh7Ny3aBPA1Mwa5UY",
  authDomain: "manu-top.firebaseapp.com",
  projectId: "manu-top",
  messagingSenderId: "620053818559",
  appId: "1:620053818559:web:53ad2e3dd17e674f956a0a"
});

firebase.messaging();
