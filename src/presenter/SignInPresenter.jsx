import { SignInView } from "@/views/signInView";
import { observer } from "mobx-react-lite";

const SignInPresenter = observer(function SignInPresenterRender({ model }) {
	return (
		<SignInView
			onSubmitForm={onSubmitFormACB}
			onGoogleAuth={authenticateWithGoogleACB}
		/>
	);

	function authenticateWithGoogleACB() {
		model.firebase.initiateGoogleAuthentication();
	}

	async function onSubmitFormACB(values) {
		const { emailAddress, password } = values;
		model.firebase.signInWithEmailAndPassword(emailAddress, password);
	}
});

export default SignInPresenter;
