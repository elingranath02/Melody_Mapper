import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "./firebaseConfig";

const signUpWithEmail = async (email, password) => {
  try {
    const userCredentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredentials.user;
  } catch (error) {
    throw error;
  }
};

const signInWithEmail = async (email, password) => {
  try {
    const userCredentials = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredentials;
  } catch (error) {
    throw error;
  }
};

const googleAuthentication = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    const user = result.user;
    const email = user.email;

    const credential = GoogleAuthProvider.credentialFromResult(result);
    const accessToken = credential.accessToken;

    return { email, accessToken };
  } catch (error) {
    console.error("AUTH error:", error);
    console.error("AUTH CODE:", error.code);
    throw error;
  }
};

async function signOutUser() {
  await signOut(auth);
}

function convertEmailToFirebaseId(email) {
  return email.replace(/\./g, "_");
}

function verifyEmail(email) {
  return getAuth()
    .getUserByEmail(email)
    .then((userRecord) => {
      return true;
    })
    .catch((error) => {
      return false;
    });
}

export {
  googleAuthentication,
  signInWithEmail,
  signOutUser,
  signUpWithEmail,
  convertEmailToFirebaseId,
};
