import { ResultView } from "@/views/resultView"
import { observer } from "mobx-react-lite";
import { useNavigate } from 'react-router-dom';

const ResultPresenter = observer(

    function ResultPresenterRender({ wikiModel, spotifyModel }){
        const navigate = useNavigate();

        if(wikiModel.currentScore && wikiModel.currentBirthPlaceName && wikiModel.currentDistance && wikiModel.totalScore && wikiModel.currentArtistName){
            return(
                <ResultView wikiModel={wikiModel} currentDistance={wikiModel.currentDistance} currentScore={wikiModel.currentScore} totalScore={wikiModel.totalScore}
                currentArtistName={wikiModel.currentArtistName} currentBirthPlaceName={wikiModel.currentBirthPlaceName} searchParams={wikiModel.searchParams} getNewSong={nextArtistAndIdACB}></ResultView>
            );
        } else {
            return <img src="https://i.gifer.com/ZC9Y.gif" />;
        }

        function nextArtistAndIdACB(){
            if(!wikiModel.searchParams){
            console.log("game is over")
            navigate('/game');
        } else {
            wikiModel.currentArtistName = wikiModel.searchParams[0];
            spotifyModel.currentSpotifyId = spotifyModel.spotifyIds[0];
            console.log("new current artist and spotifyId", spotifyModel.currentSpotifyId);
            wikiModel.searchParams.shift();
            spotifyModel.spotifyIds.shift();
            console.log("removed that artist and id from searchparams");
            navigate('/game');
        }
        }

    }

    

);

export default ResultPresenter