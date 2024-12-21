import { observer } from "mobx-react-lite";
import { SignUpView } from "../views/signUpView";
import { useNavigate } from "react-router-dom";

const SignUpPresenter = observer(function SignUpPresenter({ model }) {
	const navigate = useNavigate();

	return (
		<SignUpView
			onSubmitForm={onSubmitFormACB}
			onGoogleAuth={authenticateWithGoogleACB}
		/>
	);

	function navigateToHomeACB() {
		navigate("/");
	}

	function authenticateWithGoogleACB() {
		model.firebase.initiateGoogleAuthentication();
		navigateToHomeACB();
	}

	async function onSubmitFormACB(values) {
		const { emailAddress, password } = values;
		model.firebase.signUpWithEmailAndPassword(emailAddress, password);
		navigateToHomeACB();
	}
});

export default SignUpPresenter;
