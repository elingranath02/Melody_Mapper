import { SignInView } from "@/views/signInView";
import { SpotifyLoginView } from "@/views/spotifyLoginView";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";

const SignInPresenter = observer(function SignInPresenterRender({
	model,
	redirectHome
}) {
	const navigate = useNavigate();

	if (!model.spotifyApi.isLoggedIn) {
		return <SpotifyLoginView model={model} redirectPage={"/signin"}></SpotifyLoginView>;
	}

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
		if (redirectHome) {
			navigateToHomeACB();
		}
	}

	async function onSubmitFormACB(values) {
		const { emailAddress, password } = values;
		await model.firebase.signInWithEmailAndPassword(emailAddress, password);
		if (redirectHome) {
			navigateToHomeACB();
		}
	}
});

export default SignInPresenter;
