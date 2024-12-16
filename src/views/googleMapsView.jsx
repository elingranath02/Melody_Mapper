import {
	APIProvider,
	AdvancedMarker,
	Map,
	Pin,
} from "@vis.gl/react-google-maps";
import { useState } from "react";

export function GoogleMapsView({ model, onSearchArtist, onLogPosition, paused }){
    const startState = false;
    const [markerPosition, setMarkerPosition] = useState(null);
    const [markerState, setMarkerState] = useState(startState);

	return (
		<div className="relative w-full h-screen overflow-hidden">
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
			<button
				onClick={logPositionACB}
				className="px-3 py-1 border border-white rounded-3xl text-4xl text-white flex flex-col items-center"
			>
				End
			</button>
		</APIProvider>
		</div>
	);

	/*export function GoogleMapsView() {
	return <div>Maps commented out</div>;
}*/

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
