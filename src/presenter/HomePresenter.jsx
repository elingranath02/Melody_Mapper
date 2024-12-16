import { HomeView } from "../views/homeView.jsx";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";

const HomePresenter = observer(
	function HomePresenterRender({ model }) {
	const navigate = useNavigate();

	return <HomeView onStartGame={navToGameModesACB} />;

	function navToGameModesACB(gameMode) {
		model.gameLogic.currentGameMode = gameMode;
		model.spotifyApi.isActive = false;
		model.gameLogic.totalScore = null;
		model.spotifyApi.firstSong = true;
		navigate("/loginandstart");

		/*if(!model.accessToken){
			navigate("/signin");
		} else{
			navigate("/game");
		}*/
	}
});

export default HomePresenter;
