import {
  APIProvider,
  AdvancedMarker,
  Map,
  Pin,
} from "@vis.gl/react-google-maps";
import { useState } from "react";

export function GoogleMapsView({
  model,
  onSearchArtist,
  onLogPosition,
  paused,
}) {
  const startState = false;
  const [markerPosition, setMarkerPosition] = useState(null);
  const [markerState, setMarkerState] = useState(startState);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="fixed top-1 mt-6 right-0 w-full pointer-events-none">
        <div className="relative flex justify-top p-4 pointer-events-auto">
          <button
            className="border border-white rounded-full px-5 py-3 text-white fixed-top-2"
            onClick={closeACB}
          >
            X
          </button>
        </div>
      </div>
      <APIProvider
        apiKey="AIzaSyDpBGBlT3a62Wv-5P5aWbLjHXVj3mEMLi8"
        onLoad={loadedACB}
      >
        <div className="h-3/4 w-3/4 mx-auto mt-7">
          <Map
            defaultZoom={model.googleMapsApi.zoomLevel}
            defaultCenter={model.googleMapsApi.startPosition}
            mapId="3ce52881d2e202b2"
            onCameraChanged={changedCameraACB}
            onDblclick={getMarkerACB}
            options={{
              mapTypeControl: false,
              streetViewControl: false,
              fullscreenControl: false,
            }}
          >
            {showMarker(markerState)}
          </Map>
        </div>
        <div className="fixed bottom-1 right-0 w-full pointer-events-none">
          <div className="relative flex justify-end p-4 pointer-events-auto">
            <button
              disabled={!markerState}
              onClick={logPositionACB}
              className="px-3 py-1 border border-white rounded-3xl text-white text-4xl mr-8"
            >
              End
            </button>
          </div>
        </div>
      </APIProvider>
    </div>
  );

  /*export function GoogleMapsView() {
	return <div>Maps commented out</div>;
}*/

  function closeACB() {
    paused();
    model.spotifyApi.firstSong = true;
    window.location.replace("http://localhost:8080/");
  }

  function loadedACB() {
    console.log("Map was loaded");
    return onSearchArtist();
  }

  function changedCameraACB(event) {
    /*console.log(
			"Camera changed:",
			event.detail.center,
			"Zoom:",
			event.detail.zoom
		);*/
  }

  function getMarkerACB(event) {
    console.log(event);
    const newPos = event.detail.latLng;
    console.log("pos:", newPos);
    setMarkerPosition(newPos);
    setMarkerState(true);
  }

  function showMarker() {
    if (markerState) {
      return (
        <AdvancedMarker
          position={markerPosition}
          draggable={true}
          onDragEnd={dragEndACB}
        >
          <Pin
          /*background={'#0f9d58'}
                borderColor={'#006425'}
                glyphColor={'#60d98f'}*/
          ></Pin>
        </AdvancedMarker>
      );
    }
  }

  function dragEndACB(event) {
    const newPos = event.latLng.toJSON();
    setMarkerPosition(newPos);
  }

  function logPositionACB(event) {
    console.log(event);
    paused();
    return onLogPosition(markerPosition);
  }
}
