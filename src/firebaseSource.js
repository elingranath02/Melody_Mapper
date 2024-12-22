import {
	createUserWithEmailAndPassword,
	getAdditionalUserInfo,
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
		.catch((error) => {
			const errorCode = error.code;
			const errorMessage = error.message;
			console.log(errorCode, errorMessage);
		});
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

		return { email, accessToken }; // Ensure you return the email and access token
	} catch (error) {
		console.error("Authentication error:", error);
		throw new Error(`Failed to authenticate: ${error.message}`);
	}
};

function signOutUser() {
	signOut(auth)
		.catch((error) => {
			console.log("Could not log out", error.code, error.message);
		});
}

export { googleAuthentication, signInWithEmail, signOutUser, signUpWithEmail };
