import { HomeView } from "../views/homeView.jsx";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";

const HomePresenter = observer(
	function HomePresenterRender({ model }) {
	const navigate = useNavigate();

	return <HomeView onStartGame={navToGameModesACB} />;

	function navToGameModesACB(gameMode) {
		console.log("gamemode in home:", gameMode);
		localStorage.setItem("gameMode", gameMode);
		model.gameLogic.currentGameMode = gameMode;
		model.spotifyApi.isActive = false;
		model.gameLogic.totalScore = null;
		model.spotifyApi.firstSong = true;
		return navigate("/loginandstart");

		/*if(!model.accessToken){
			navigate("/signin");
		} else{
			navigate("/loginandstart");
		}*/
	}
});

export default HomePresenter;
