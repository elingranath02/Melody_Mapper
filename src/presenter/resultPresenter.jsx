import { ResultView } from "@/views/resultView"
import { FinalResultView } from "@/views/finalResultView";
import { observer } from "mobx-react-lite";
import { useNavigate } from 'react-router-dom';
import React, { useState } from "react";

const ResultPresenter = observer(

    function ResultPresenterRender({ wikiModel, spotifyModel }){
        const navigate = useNavigate();
        const [finalResult, setFinalResult] = useState(false);

        if(wikiModel.currentScore && wikiModel.currentBirthPlaceName && wikiModel.currentDistance && wikiModel.totalScore && wikiModel.currentArtistName && !finalResult){
            return(
                <ResultView wikiModel={wikiModel} currentDistance={wikiModel.currentDistance} currentScore={wikiModel.currentScore} totalScore={wikiModel.totalScore}
                currentArtistName={wikiModel.currentArtistName} currentBirthPlaceName={wikiModel.currentBirthPlaceName} searchParams={wikiModel.searchParams} 
                currentLongAndLat={wikiModel.currentLongAndLat} currentPlayerLongAndLat={wikiModel.currentPlayerLongAndLat} startPosition={wikiModel.startPosition} 
                zoomLevel={wikiModel.zoomLevel} getNewSong={nextArtistAndIdACB}></ResultView>
            );
        } else if(finalResult){
            return <FinalResultView wikiModel={wikiModel} totalScore={wikiModel.totalScore} onLeaderboardClicked={navToLeaderboardACB}></FinalResultView>
        }else {
            return <img src="https://i.gifer.com/ZC9Y.gif" />;
        }

        function nextArtistAndIdACB(){
            wikiModel.currentArtistName = wikiModel.searchParams[0];
            spotifyModel.currentSpotifyId = spotifyModel.spotifyIds[0];
            console.log("new current artist and spotifyId", spotifyModel.currentSpotifyId);
            wikiModel.searchParams.shift();
            spotifyModel.spotifyIds.shift();
            console.log("removed that artist and id from searchparams");

            if(!spotifyModel.currentSpotifyId){
                console.log("game is over");
                setFinalResult(true);
                spotifyModel.isActive = false;
            } else{
                navigate('/realgame');
            }
        }

        function navToLeaderboardACB(){
            navigate('/leaderboard');
        }


    }

    

);

export default ResultPresenter