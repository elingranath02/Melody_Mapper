import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAIXENQgSdH5NxGWjNhW9Qji3cmsK6Vurc",
  authDomain: "melodymapper-236fb.firebaseapp.com",
  projectId: "melodymapper-236fb",
  storageBucket: "melodymapper-236fb.firebasestorage.app",
  messagingSenderId: "771715135827",
  appId: "1:771715135827:web:2678e2b7e0d06714e349a6",
  measurementId: "G-2C1DVH0CST",
  databaseURL:
    "https://melodymapper-236fb-default-rtdb.europe-west1.firebasedatabase.app",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export { app, auth, db };
