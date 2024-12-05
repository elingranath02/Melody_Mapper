import { HomeView } from "../views/homeView.jsx";
import { observer } from "mobx-react-lite";

const HomePresenter = observer(

function HomePresenterRender(props) {
	return <HomeView onStartGame={shuffleArtistsACB}/>;

	function shuffleArtistsACB(){
		props.wikiModel.shuffleArtistsAndIds(props.spotifyModel);
	}
}
);

export default HomePresenter;
