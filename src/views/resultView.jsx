import {
	Map,
	APIProvider,
	AdvancedMarker,
	Pin,
} from "@vis.gl/react-google-maps";

export function ResultView({ model, getNewSong }) {
	if (!model.wikiDataApi.searchParams) {
		return (
			<div>
				<div>Total score: {model.gameLogic.totalScore}</div>
			</div>
		);
	} else if (
		model.gameLogic.currentScore &&
		model.wikiDataApi.currentBirthPlaceName &&
		model.gameLogic.currentDistance &&
		model.gameLogic.totalScore &&
		model.wikiDataApi.currentArtistName
	) {
		return (
			<div>
				<div>Score: {model.gameLogic.currentScore}</div>
				<div>
					Distance from {model.wikiDataApi.currentBirthPlaceName}:{" "}
					{model.gameLogic.currentDistance}{" "}km
				</div>
				<div>Artist: {model.wikiDataApi.currentArtistName}</div>
				<div>Total score: {model.gameLogic.totalScore}</div>
				<button
					onClick={nextSongACB}
					className="px-3 py-1 border border-black rounded-3xl text-4xl"
				>
					Next!
				</button>
				<div>{showMap()}</div>
			</div>
		);
	}

	return (
		<div>
			<div>Wrong</div>
			<button onClick={nextSongACB}>Next song!</button>
		</div>
	);

	function nextSongACB() {
		return getNewSong();
	}

	function showMap() {
		if (
			model.wikiDataApi.currentLongAndLat &&
			model.wikiDataApi.currentPlayerLongAndLat
		) {
			return (
				<APIProvider
					apiKey="AIzaSyDpBGBlT3a62Wv-5P5aWbLjHXVj3mEMLi8"
					onLoad={loadedACB}
				>
					<div style={{ height: "500px", width: "80%" }}>
						<Map
							defaultZoom={model.googleMapsApi.zoomLevel}
							defaultCenter={model.googleMapsApi.startPosition}
							mapId="3ce52881d2e202b2"
							onCameraChanged={changedCameraACB}
						>
							<AdvancedMarker position={model.wikiDataApi.currentLongAndLat}>
								<Pin
									background={"#0f9d58"}
									borderColor={"#006425"}
									glyphColor={"#60d98f"}
								></Pin>
							</AdvancedMarker>
							<AdvancedMarker
								position={model.wikiDataApi.currentPlayerLongAndLat}
							>
								<Pin
								/*background={'#0f9d58'}
                borderColor={'#006425'}
                glyphColor={'#60d98f'}*/
								></Pin>
							</AdvancedMarker>
						</Map>
					</div>
				</APIProvider>
			);
		}
	}
	function loadedACB() {
		console.log("Map was loaded");
	}

	function changedCameraACB(event) {
		/*console.log(
			"Camera changed:",
			event.detail.center,
			"Zoom:",
			event.detail.zoom
		);*/
	}
}
