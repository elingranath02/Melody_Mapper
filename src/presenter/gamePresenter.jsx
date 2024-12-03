import { React } from "react";
import { GoogleMapsView } from "../views/googleMapsView";

function GamePresenter(){

    return <div><GoogleMapsView onLogPosition={calculateScoreACB}></GoogleMapsView></div>

    function calculateScoreACB(position){
        console.log("Latitude:", position.lat);
        console.log("Longitude:", position.lng);
    }

}

export default GamePresenter;