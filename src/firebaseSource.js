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
	const userCredentials = await signInWithEmailAndPassword(
		auth,
		email,
		password
	).catch((error) => {
		const errorCode = error.code;
		const errorMessage = error.message;
		console.log(errorCode, errorMessage);
	});
	return userCredentials;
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
		console.error("Authentication error:", error);
		throw new Error(`Failed to authenticate: ${error.message}`);
	}
};

function signOutUser() {
	signOut(auth).catch((error) => {
		console.log("Could not log out", error.code, error.message);
	});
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
