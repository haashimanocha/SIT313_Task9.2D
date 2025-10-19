import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// const firebaseConfig = {
//   apiKey: "AIzaSyCRgbk6UpJ41zx3X4xVvob0SoZzv0hWIDA",
//   authDomain: "quespage-189f4.firebaseapp.com",
//   projectId: "quespage-189f4",
//   storageBucket: "quespage-189f4.firebasestorage.app",
//   messagingSenderId: "906215592687",
//   appId: "1:906215592687:web:9e790a3202defc77a8c11a",
//   measurementId: "G-7YNQVXDDSM"
// };
const firebaseConfig = {
  apiKey: "AIzaSyAVs3kcy1AZ5yZMUfDDVShgsUuwW68oWNQ",
  authDomain: "logintask-9b076.firebaseapp.com",
  projectId: "logintask-9b076",
  storageBucket: "logintask-9b076.firebasestorage.app",
  messagingSenderId: "539486577651",
  appId: "1:539486577651:web:702146bcea2ed0bf9fe886",
  measurementId: "G-0R1D104ENS"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export default app;