// Web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyDGt9S--eshNw6Lm2wZKyJtFBOkJZWVFVY",
  authDomain: "chatbot-for-students-723b7.firebaseapp.com",
  projectId: "chatbot-for-students-723b7",
  storageBucket: "chatbot-for-students-723b7.firebasestorage.app",
  messagingSenderId: "66326298695",
  appId: "1:66326298695:web:eb213917205a2105eeb162",
  measurementId: "G-3VFG6QRGSJ"
};

// Standalone Firebase Client Instance
export const firebaseApp = {
  name: "[DEFAULT]",
  options: firebaseConfig
};

export const auth = {
  currentUser: null
};

export const db = {};
export const storage = {};
export const analytics = null;

export const signInWithEmailAndPassword = async (authObj, email, password) => {
  return { user: { uid: "demo_user_id", email } };
};

export const createUserWithEmailAndPassword = async (authObj, email, password) => {
  return { user: { uid: "demo_user_id", email } };
};

export const signOut = async () => {};

export const onAuthStateChanged = (authObj, callback) => {
  return () => {};
};

export const doc = (...args) => args.join('/');
export const setDoc = async () => {};
export const getDoc = async () => ({ exists: () => false, data: () => ({}) });

export default firebaseApp;
