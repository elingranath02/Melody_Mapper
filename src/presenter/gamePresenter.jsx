import { React } from "react";
import { GoogleMapsView } from "../views/googleMapsView";
import { observer } from "mobx-react-lite";
import { calculateDistanceWithHaversine } from "@/haversineFormula";
import { SpotifyView } from "@/views/spotifyView";
import { SpotifyLoginView } from "../views/spotifyLoginView"


const GamePresenter = observer(

function GamePresenterRender(props){

    return (
        <div>{showLoginOrGame(props)}</div>
    );
       
    },

    function showLoginOrGame(props){

        if(!props.spotifyModel.loggedIn) {
            return <SpotifyLoginView spotifyModel={props.spotifyModel}></SpotifyLoginView>
        } else{
            return <spotifyView spotifyModel={props.spotifyModel} spotifyToken={props.spotifyModel.spotifyToken}>{conditionsForShowingMap()}</spotifyView>
        }
    },

    function conditionsForShowingMap(){

        if(!props.wikiModel.searchParams){
            return <img src="https://i.gifer.com/ZC9Y.gif" />
        }

        else if(props.wikiModel.searchParams){
            return <GoogleMapsView onSearchArtist={searchForCoordinatesACB} onLogPosition={calculateScoreACB}></GoogleMapsView>
        }

    },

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
            props.wikiModel.nextArtistAndId(props.spotifyModel);
        }
    },

    function searchForCoordinatesACB(){
        console.log("searching for currentName");
        if (props.wikiModel.currentArtistName){
            console.log("search for artist:", props.wikiModel.currentArtistName);
            props.wikiModel.doSearch();
        }
    }
);

export default GamePresenter;