// import { initializeApp } from "firebase/app";

// // Import Firebase services
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";   
// import { getStorage } from "firebase/storage";      

// // Config
// const firebaseConfig = {
//   apiKey: "AIzaSyC_Mzv-6DNEysBuTHrFHkdqBZdRBVTF7Zw",
//   authDomain: "mini-hacathon-41ae7.firebaseapp.com",
//   projectId: "mini-hacathon-41ae7",
//   storageBucket: "mini-hacathon-41ae7.appspot.com",
//   messagingSenderId: "1007740247476",
//   appId: "1:1007740247476:web:095d2cde90cb258b7026e1"
// };
// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";   
 import { getStorage } from "firebase/storage";   

const firebaseConfig = {
  apiKey: "AIzaSyBzObev204_LwRlA8ZDb01pBt59oddq42w",
  authDomain: "hat1-86ca8.firebaseapp.com",
  projectId: "hat1-86ca8",
  storageBucket: "hat1-86ca8.appspot.com",   // ✅ fixed
  messagingSenderId: "844090264312",
  appId: "1:844090264312:web:ea70e2feda23d59e14090d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
export const auth = getAuth(app);       
export const db = getFirestore(app);     
export const storage = getStorage(app);  

export default app;
