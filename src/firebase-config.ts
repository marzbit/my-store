// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyB8d1fjSMHI2q1XskQeU9btQMW_GXtnWcI',
  authDomain: 'my-store-c769c.firebaseapp.com',
  projectId: 'my-store-c769c',
  storageBucket: 'my-store-c769c.appspot.com',
  messagingSenderId: '246662315721',
  appId: '1:246662315721:web:be16f104472334adc31718',
  measurementId: 'G-VPQYX6CJ0G'
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const app = initializeApp(firebaseConfig);
