import { observer } from "mobx-react-lite";
import { useNavigate } from 'react-router-dom';
import React from "react";
import { GameModesView } from "@/views/gameModesView";
import { SpotifyLoginView } from "@/views/spotifyLoginView";
import { artistsList, artistsListSwe, artistsListUS } from "@/artists";

const GameModesPresenter = observer(

    function GameModesPresenterRender({ wikiModel, spotifyModel }){
        const navigate = useNavigate();

        return <div>{showLoginOrGameModes()}</div>

        
        function showLoginOrGameModes(){

            if(!spotifyModel.isLoggedIn){
                return (<SpotifyLoginView spotifyModel={spotifyModel}
                    currentSpotifyId={spotifyModel.currentSpotifyId} isLoggedIn={spotifyModel.isLoggedIn}
                    spotifyToken={spotifyModel.spotifyToken}></SpotifyLoginView>);
            } else {
                return (<GameModesView onWorldClicked={selectWorldACB} onSweClicked={selectSweACB} onUsaClicked={selectUsaACB}></GameModesView>);
            }

        }
        
        function selectWorldACB(){
            console.log("selected world");
            wikiModel.startPosition = { lat: 0, lng: 0 };
            wikiModel.zoomLevel = 2;
            wikiModel.currentGameMode = 1;
            shuffleArtistsAndIds(artistsList);
        }

        function selectSweACB(){
            console.log("selected Sweden");
            wikiModel.startPosition = { lat: 62, lng: 16 };
            wikiModel.zoomLevel = 4;
            wikiModel.currentGameMode = 2;
            shuffleArtistsAndIds(artistsListSwe);
        }

        function selectUsaACB(){
            console.log("selected Usa");
            wikiModel.startPosition = { lat: 39, lng: -102 };
            wikiModel.zoomLevel = 4;
            wikiModel.currentGameMode = 3;
            shuffleArtistsAndIds(artistsListUS);
        }

        function shuffleArtistsAndIds(listOfArtists){
            console.log("starting to shuffle");
                const indexes = new Set();
                while (indexes.size < 5){
                    const randomIndex = Math.floor(Math.random() * listOfArtists.length);
                    indexes.add(randomIndex);
                    console.log(randomIndex);
                }
                console.log(indexes);
                const arrayIndexes = Array.from(indexes);
                console.log("array:", arrayIndexes);

                wikiModel.artists = arrayIndexes.map(index => listOfArtists[index].name);

                wikiModel.searchParams = wikiModel.artists;

                spotifyModel.spotifyIds = arrayIndexes.map(index => listOfArtists[index].spotifyId);
    
                console.log("spotify ids halåååå:", spotifyModel.spotifyIds);
    
                wikiModel.currentArtistName = wikiModel.artists[0];
                console.log("added:", wikiModel.currentArtistName, "as current artist");
                spotifyModel.updateCurrentSpotifyId(spotifyModel.spotifyIds[0]);
                console.log("added:", spotifyModel.currentSpotifyId, "as spotify id");
    
                wikiModel.searchParams.shift();
                spotifyModel.spotifyIds.shift();
    
                console.log("removed currentArtist:", wikiModel.searchParams);
                console.log("removed currentSpotifyId:", spotifyModel.spotifyIds);
                spotifyModel.isActive = true;
                console.log("active?",spotifyModel.isActive);
                return navigate('/realgame');
        }
    }
);

export default GameModesPresenter