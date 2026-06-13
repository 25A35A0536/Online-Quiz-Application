// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvBWNHqu6KQWFsxKdhwDQkDXC5s2rDSio",
  authDomain: "mahabharat-quiz-a03db.firebaseapp.com",
  projectId: "mahabharat-quiz-a03db",
  storageBucket: "mahabharat-quiz-a03db.firebasestorage.app",
  messagingSenderId: "1073522486582",
  appId: "1:1073522486582:web:b5fbf25d18ab381c0d5797",
  measurementId: "G-V8NE7G3L88"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);