import { React } from "react";
import { GoogleMapsView } from "../views/googleMapsView";
import { observer } from "mobx-react-lite";
import { calculateDistanceWithHaversine } from "@/haversineFormula";
import { SpotifyView } from "@/views/spotifyView";
import { SpotifyLoginView } from "../views/spotifyLoginView"


const GamePresenter = observer(

function GamePresenterRender(props){

    return (
        <div>{showLoginOrGame()}</div>
    );
    

    function showLoginOrGame(){

        if(!props.spotifyModel.isLoggedIn) {
            return <SpotifyLoginView spotifyModel={props.spotifyModel} currentSpotifyId={props.spotifyModel.currentSpotifyId} isLoggedIn={props.spotifyModel.isLoggedIn} spotifyToken={props.spotifyModel.spotifyToken}></SpotifyLoginView>
        } else if(!props.spotifyModel.currentSpotifyId){
            return <img src="https://i.gifer.com/ZC9Y.gif" />

        }else if(props.spotifyModel.currentSpotifyId){
            return <SpotifyView spotifyModel={props.spotifyModel}
            isPlaying={props.spotifyModel.isPlaying} spotifyToken={props.spotifyModel.spotifyToken} 
            currentSpotifyId={props.spotifyModel.currentSpotifyId} player={props.spotifyModel.player} 
            device_id={props.spotifyModel.device_id} topTracksUri={props.spotifyModel.topTracksUri} 
            topTracksJson={props.spotifyModel.topTracksJson} newSong={props.spotifyModel.newSong}>{conditionsForShowingMap()}</SpotifyView>
        }
    }

    function conditionsForShowingMap(){

        if(!props.wikiModel.searchParams){
            return <img src="https://i.gifer.com/ZC9Y.gif" />
        }

        else if(props.wikiModel.searchParams){
            return <GoogleMapsView onSearchArtist={searchForCoordinatesACB} onLogPosition={calculateScoreACB}></GoogleMapsView>
        }

    }

    function calculateScoreACB(position){
        console.log("Player latitude:", position.lat);
        console.log("Player longitude:", position.lng);

        if(props.wikiModel.currentLongAndLat){
            console.log("real long and lat was:", props.wikiModel.currentLongAndLat.long, props.wikiModel.currentLongAndLat.lat);
            const distance = calculateDistanceWithHaversine(position,props.wikiModel.currentLongAndLat);
            console.log("distance:", distance);
        }

        if(!props.wikiModel.searchParams){
            console.log("game is over")
        } else {
            props.wikiModel.currentArtistName = props.wikiModel.searchParams[0];
            props.spotifyModel.currentSpotifyId = props.spotifyModel.spotifyIds[0];
            console.log("new current artist and spotifyId");
            props.wikiModel.searchParams.shift();
            props.spotifyModel.spotifyIds.shift();
            console.log("removed that artist and id from searchparams");
        }
    }

    function searchForCoordinatesACB(){
        console.log("searching for currentName");
        if (props.wikiModel.currentArtistName){
            console.log("search for artist:", props.wikiModel.currentArtistName);
            props.wikiModel.doSearch();
        }
    }

}
);


export default GamePresenter;