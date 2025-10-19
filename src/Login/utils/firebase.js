import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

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
export const auth = getAuth();
export const db = getFirestore();

export const signupwithemailandpassword = (email, password) => 
createUserWithEmailAndPassword(auth, email, password);

export const loginwithemailandpassword = (email, password) =>
signInWithEmailAndPassword(auth, email, password);

export const createUserDoc = async (userAuth, otherinfo) => {
  if (!userAuth) return;
  const userDocRef = doc(db, 'users', userAuth.uid);
  const userSnapshot = await getDoc(userDocRef);

  if (!userSnapshot.exists()) {
    const { displayName, email } = userAuth;
    const createdAt = new Date();

    try {
      await setDoc(userDocRef, {
        displayName,
        email,
        createdAt,
        ...otherinfo
      });
    } catch (error) {
      console.log("Error creating user document:", error.message);
    }
  }

  return userDocRef;
};

export const createUserWithEmail = async (email, password, name) => {
  const userCredential = await signupwithemailandpassword(email, password);
  await createUserDoc(userCredential.user, { name });
  return userCredential;
};