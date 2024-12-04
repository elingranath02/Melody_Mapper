import { React } from "react";
import { GoogleMapsView } from "../views/googleMapsView";

function GamePresenter(props){

    return <div>{conditionsForShowingMap(props.wikiModel.artists)}</div>

    function conditionsForShowingMap(param){

        if(!param){
            return <div>not started</div>
        }

        else if(param){
            return <GoogleMapsView onSearchArtist={searchForCoordinatesACB} onLogPosition={calculateScoreACB}></GoogleMapsView>
        }

    }

    function calculateScoreACB(position){
        console.log("Latitude:", position.lat);
        console.log("Longitude:", position.lng);
    }

    function searchForCoordinatesACB(){
        props.wikiModel.doSearch(props.wikiModel.currentSearchParam);
    }

}

export default GamePresenter;