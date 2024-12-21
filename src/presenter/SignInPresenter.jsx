import { SignInView } from "@/views/signInView";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";

const SignInPresenter = observer(function SignInPresenterRender({ model }) {
	const navigate = useNavigate();

	return (
		<SignInView
			onSubmitForm={onSubmitFormACB}
			onGoogleAuth={authenticateWithGoogleACB}
		/>
	);

	function navigateToHomeACB() {
		navigate("/");
	}

	async function authenticateWithGoogleACB() {
		await model.firebase.initiateGoogleAuthentication();
		navigateToHomeACB();
	}

	async function onSubmitFormACB(values) {
		const { emailAddress, password } = values;
		await model.firebase.signInWithEmailAndPassword(emailAddress, password);
		navigateToHomeACB();
	}
});

export default SignInPresenter;
