import { SignInView } from "@/views/signInView";
import { SpotifyLoginView } from "@/views/spotifyLoginView";
import { observer } from "mobx-react-lite";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignInPresenter = observer(function SignInPresenterRender({
	model,
	redirectHome,
}) {
	const navigate = useNavigate();
	const [errorMessage, setErrorMessage] = useState({});

	// if (!model.spotifyApi.isLoggedIn) {
	// 	return (
	// 		<SpotifyLoginView
	// 			model={model}
	// 			redirectPage={"/signin"}
	// 		></SpotifyLoginView>
	// 	);
	// }

	return (
		<SignInView
			onSubmitForm={onSubmitFormACB}
			onGoogleAuth={authenticateWithGoogleACB}
			errorMessage={errorMessage}
		/>
	);

	function navigateToHome() {
		navigate("/");
	}

	async function authenticateWithGoogleACB() {
		try {
			await model.firebase.initiateGoogleAuthentication();
			navigateToHome();
		} catch (error) {
			if (error.code === "auth/popup-closed-by-user") {
				setErrorMessage({
					errorCode: error.code,
					errorPrompt: "Sign in with Google pop-up was closed. Try again.",
				});
			}
		}
	}

	async function onSubmitFormACB(values) {
		const { emailAddress, password } = values;

		try {
			await model.firebase.signInWithEmailAndPassword(emailAddress, password);
			if (redirectHome) {
				navigateToHome();
			}
		} catch (error) {
			if (error.code === "auth/invalid-login-credentials") {
				setErrorMessage({
					errorCode: error.code,
					errorPrompt: "Invalid email and/or password.",
				});
			} else {
				setErrorMessage({
					errorCode: "auth/general-error",
					errorPrompt: "Unexpected error, please try again later...",
				});
			}
		}
	}
});

export default SignInPresenter;
