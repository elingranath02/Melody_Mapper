import { React } from "react";
import { GoogleMapsView } from "../views/googleMapsView";

function GamePresenter(props){

    return <div><GoogleMapsView onSearchArtist={searchForCoordinatesACB} onLogPosition={calculateScoreACB}></GoogleMapsView></div>

    function calculateScoreACB(position){
        console.log("Latitude:", position.lat);
        console.log("Longitude:", position.lng);
    }

    function searchForCoordinatesACB(){
        props.wikiModel.doSearch(props.wikiModel.currentSearchParam);
    }

}

export default GamePresenter;