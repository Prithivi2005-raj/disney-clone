import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD6E7qcitl5HhIqpXgEP8qj0q5YP5QHU0I",
  authDomain: "disney-clone-431e1.firebaseapp.com",
  projectId: "disney-clone-431e1",
  storageBucket: "disney-clone-431e1.firebasestorage.app",
  messagingSenderId: "746154202556",
  appId: "1:746154202556:web:d1d17b09738b9d3ecbc7b9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export default app; 