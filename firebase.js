// firebase.js

import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

// React Native Firebase automatically uses google-services.json
// No need for manual configuration

const createUserWithEmailAndPassword = (email, password) => {
  return auth().createUserWithEmailAndPassword(email, password);
};

const signInWithEmailAndPassword = (email, password) => {
  return auth().signInWithEmailAndPassword(email, password);
};

const signOut = () => {
  return auth().signOut();
};

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  storage,
  firestore,
};

export const FIREBASE_DB = firestore();