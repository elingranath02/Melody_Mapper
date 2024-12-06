import { ResultView } from "@/views/resultView"
import { observer } from "mobx-react-lite";

const ResultPresenter = observer(

    function ResultPresenterRender(props){


        return(
            <div><ResultView wikiModel={props.wikiModel} currentDistance={props.wikiModel.currentDistance} currentScore={props.wikiModel.currentScore} totalScore={props.wikiModel.totalScore}
            currentArtistName={props.wikiModel.currentArtistName} currentBirthPlaceName={props.wikiModel.currentBirthPlaceName} getNewSong={nextArtistAndIdACB}></ResultView></div>
        );

        function nextArtistAndIdACB(){
            if(!props.wikiModel.searchParams){
            console.log("game is over")
        } else {
            props.wikiModel.currentArtistName = props.wikiModel.searchParams[0];
            props.spotifyModel.currentSpotifyId = props.spotifyModel.spotifyIds[0];
            console.log("new current artist and spotifyId", props.spotifyModel.currentSpotifyId);
            props.wikiModel.searchParams.shift();
            props.spotifyModel.spotifyIds.shift();
            console.log("removed that artist and id from searchparams");
        }
        }
    }

    

);

export default ResultPresenter