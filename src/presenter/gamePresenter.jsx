import { React } from "react";
import { GoogleMapsView } from "../views/googleMapsView";
import { observer } from "mobx-react-lite";
import { calculateDistanceWithHaversine } from "@/haversineFormula";

const GamePresenter = observer(

function GamePresenterRender(props){

    return <div>{conditionsForShowingMap()}</div>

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
            props.wikiModel.currentSpotifyId = props.wikiModel.spotifyIds[0];
            console.log("new current artist and spotifyId");
            props.wikiModel.searchParams.shift();
            props.wikiModel.spotifyIds.shift();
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