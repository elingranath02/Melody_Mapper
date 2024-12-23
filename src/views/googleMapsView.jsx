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
  onClose,
}) {
  const startState = false;
  const [markerPosition, setMarkerPosition] = useState(null);
  const [markerState, setMarkerState] = useState(startState);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <div className="fixed top-1 mt-4 right-0 w-full pointer-events-none">
        <div className="relative flex justify-top p-4 pointer-events-auto">
          <button
            className="border border-white rounded-full px-4 py-2 text-white fixed top-3 left-3 z-10"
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
        <div className="md:h-3/4 w-[90%] h-[75%] md:w-3/4 mx-auto mt-[20%] md:mt-[5%]">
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
        <div className="fixed -bottom-2 -right-2 w-full pointer-events-none">
          <div className="relative flex justify-end p-4 pointer-events-auto">
            <button
              disabled={!markerState}
              onClick={logPositionACB}
              className="p-3 md:p-2 border border-white rounded-3xl text-white text-sm md:text-4xl"
            >
              Submit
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
    return onClose();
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
          <Pin></Pin>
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
