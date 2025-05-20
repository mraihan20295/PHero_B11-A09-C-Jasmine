// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAV_Vn1sYmOmq9KZ7mUoE6jurmK9R1hbiY",
  authDomain: "eventindex-d25e3.firebaseapp.com",
  projectId: "eventindex-d25e3",
  storageBucket: "eventindex-d25e3.firebasestorage.app",
  messagingSenderId: "204489346788",
  appId: "1:204489346788:web:68c660bd8103aa91f0e6f1",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
