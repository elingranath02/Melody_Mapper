import  React from "react";
import { useState } from "react";
import { Map, APIProvider, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";

export function GoogleMapsView({ startPosition, zoomLevel, onSearchArtist, onLogPosition, paused }){
    const startState = false;
    const [markerPosition, setMarkerPosition] = useState(null);
    const [markerState, setMarkerState] = useState(startState);
    
    return (<APIProvider /*apiKey="AIzaSyDpBGBlT3a62Wv-5P5aWbLjHXVj3mEMLi8"*/ onLoad={loadedACB}>
            <div style={{height:"500px", width:"80%"}}>
                <Map
                defaultZoom={zoomLevel}
                defaultCenter={startPosition}
                mapId='3ce52881d2e202b2'
                onCameraChanged={changedCameraACB} onDblclick={getMarkerACB}>{showMarker(markerState)}
                </Map>
            </div><button onClick={logPositionACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">End</button>
        </APIProvider>);


/*export function GoogleMapsView() {
	return <div>Maps commented out</div>;
}*/

    function loadedACB(){
        console.log("Map was loaded");
        return onSearchArtist()
    }

    function changedCameraACB(event){
        console.log(
            "Camera changed:",
            event.detail.center,
            "Zoom:",
            event.detail.zoom)
    };

    function getMarkerACB(event){
        console.log(event);
        const newPos = event.detail.latLng;
        console.log("pos:",newPos);
        setMarkerPosition(newPos);
        setMarkerState(true);
    }

    function showMarker(){
        if(markerState){
        return (<AdvancedMarker
            position={markerPosition}
            draggable={true}
            onDragEnd={dragEndACB}>
                <Pin
                /*background={'#0f9d58'}
                borderColor={'#006425'}
                glyphColor={'#60d98f'}*/>
                </Pin>
            </AdvancedMarker>)
        }
    }

    function dragEndACB(event){
        const newPos = event.latLng.toJSON();
        setMarkerPosition(newPos);
    }

    function logPositionACB(event){
        console.log(event);
        paused();

        return onLogPosition(markerPosition)
    }
}