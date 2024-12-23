import { observer } from "mobx-react-lite";
import { SignUpView } from "../views/signUpView";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const SignUpPresenter = observer(function SignUpPresenter({ model }) {
	const navigate = useNavigate();
	const [errorMessage, setErrorMessage] = useState({});

	return (
		<SignUpView
			onSubmitForm={createUserACB}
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

	async function createUserACB(values) {
		const { emailAddress, password } = values;

		try {
			await model.firebase.signUpWithEmailAndPassword(emailAddress, password);
		} catch (error) {
			if (error.code === "auth/email-already-in-use") {
				setErrorMessage({
					errorCode: error.code,
					errorPrompt: "The email is already in use.",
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

export default SignUpPresenter;
