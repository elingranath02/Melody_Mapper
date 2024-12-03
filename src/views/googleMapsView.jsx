import React from "react";
import { Map, APIProvider } from "@vis.gl/react-google-maps";

function changedCameraACB(event){
    console.log(
        "Camera changed:",
        event.detail.center,
        "Zoom:",
        event.detail.zoom)
};

/*
function MapsPresenter(){
    return <APIProvider apiKey="AIzaSyDpBGBlT3a62Wv-5P5aWbLjHXVj3mEMLi8" onLoad={() => console.log('Maps API has loaded.')}>
        <div style={{height:"500px", width:"80%"}}>
            <Map defaultZoom={13}
            defaultCenter={ { lat: 59.334591, lng: 18.063240 } }
            mapId='3ce52881d2e202b2'
            onCameraChanged={changedCameraACB}>
            </Map>
        </div>
    </APIProvider>
};
*/


function MapsPresenter() {
	return <div>Maps commented out</div>;
}

export default MapsPresenter;