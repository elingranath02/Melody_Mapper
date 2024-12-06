import {
	createUserWithEmailAndPassword,
	GoogleAuthProvider,
	signInWithEmailAndPassword,
	signInWithPopup,
	signOut,
} from "firebase/auth";
import { auth } from "./firebaseConfig";

const signUpWithEmail = async (email, password) => {
	const userCredentials = await createUserWithEmailAndPassword(
		auth,
		email,
		password
	)
		.then((userCredential) => {
			// Logged in automatically if successful
			const user = userCredential.user;
			console.log(user);
			// ...
		})
		.catch((error) => {
			const errorCode = error.code;
			const errorMessage = error.message;
		});
};

const signInWithEmail = async (email, password) => {
	const userCredentials = await signInWithEmailAndPassword(
		auth,
		email,
		password
	)
		.then((userCredential) => {
			// Signed in
			const user = userCredential.user;
			console.log(user);
		})
		.catch((error) => {
			const errorCode = error.code;
			const errorMessage = error.message;
		});
};

const googleAuthentication = async () => {
	const provider = new GoogleAuthProvider();
	signInWithPopup(auth, provider)
		.then((result) => {
			const credential = GoogleAuthProvider.credentialFromResult(result);
			const token = credential.accessToken;
			const user = result.user;
			console.log(user);
		})
		.catch((error) => {
			const errorCode = error.code;
			const errorMessage = error.message;
			const email = error.customData.email;
			const credential = GoogleAuthProvider.credentialFromError(error);
		});
};

function signOutUser() {
	signOut(auth)
		.then(() => {
			console.log("User is signed out!");
		})
		.catch((error) => {
			console.log("Could not log out", error.code, error.message);
		});
}

export { signUpWithEmail, signInWithEmail, googleAuthentication, signOutUser };
