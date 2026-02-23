importScripts("https://www.gstatic.com/firebasejs/8.3.2/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.3.2/firebase-messaging.js");

const firebaseConfigDev = {
  apiKey: "AIzaSyDtryoWK08aXYwbKBepmN8ckasclQtZMaU",
  authDomain: "dev-classforme-app.firebaseapp.com",
  projectId: "dev-classforme-app",
  storageBucket: "dev-classforme-app.appspot.com",
  messagingSenderId: "581962811242",
  appId: "1:581962811242:web:3dae50df6ef7ae3bdb8713",
  measurementId: "G-QF21JD1Q29",
};
const firebaseConfigProduction = {
  apiKey: "AIzaSyBDEgq3ZHLVYxzXBui61v5Ai3CFK8YWUdQ",
  authDomain: "classforme-app-23q4.firebaseapp.com",
  projectId: "classforme-app-23q4",
  storageBucket: "classforme-app-23q4.appspot.com",
  messagingSenderId: "980602630054",
  appId: "1:980602630054:web:f1a8cd011a804efa9b2967",
  measurementId: "G-BY1DWN1K2T",
};
const firebaseConfig = firebaseConfigDev;
firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// xử lý khi có notice ở nền window
// messaging.setBackgroundMessageHandler((payload) => {
//   console.log(
//     "[firebase-messaging-sw.js] Received background message ",
//     payload
//   );
//   const notificationTitle = "Background Message Title";
//   const notificationOptions = {
//     body: "Background Message body.",
//   };

//   self.registration.showNotification(notificationTitle, notificationOptions);
// });
