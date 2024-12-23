import {
  Map,
  APIProvider,
  AdvancedMarker,
  Pin,
} from "@vis.gl/react-google-maps";

export function ResultView({ model, getNewSong, onClose }) {
  console.log(
    "in result:",
    model.gameLogic.currentScore,
    model.wikiDataApi.currentBirthPlaceName,
    model.gameLogic.currentDistance,
    model.gameLogic.totalScore,
    model.wikiDataApi.currentArtistName
  );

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
      <div className="relative w-full h-screen overflow-hidden">
        <div className="fixed top-1 mt-4 right-0 w-full pointer-events-none">
          <div className="relative flex justify-top p-4 pointer-events-auto">
            <button
              className="border border-white rounded-full px-4 py-2 text-white fixed-top-2 md:fixed-top-2"
              onClick={closeACB}
            >
              X
            </button>
          </div>
        </div>
        <div className="text-white text-3xl md:text-6xl mt-10 ml-3 text-center md:ml-0">
          You got {model.gameLogic.currentScore} points!
        </div>
        <div className="text-white text-2xl text-center mt-7 mb-4">
          Total score: {model.gameLogic.totalScore}
        </div>
        <div className="relative w-full h-screen overflow-hidden">
          {showMap()}
        </div>
        <div className="fixed mb-14 md:mb-0 bottom-1 left-0 z-20 w-full pointer-events-none ml-8 p-4 text-white text-lg center justify-center">
          <div className="text-white">
            Artist:{" "}
            <a className="font-semibold">
              {model.wikiDataApi.currentArtistName}
            </a>
          </div>
          <div className="text-white">
            Birth place:{" "}
            <a className="font-semibold">
              {model.wikiDataApi.currentBirthPlaceName}
            </a>
          </div>
          <div className="text-white">
            Distance from {model.wikiDataApi.currentBirthPlaceName}:{" "}
            <a className="font-semibold">
              {model.gameLogic.currentDistance} km
            </a>
          </div>
        </div>
        <div className="fixed bottom-1 right-0 z-20 w-full pointer-events-none">
          <div className="relative flex justify-end p-4 pointer-events-auto">
            <button
              onClick={nextSongACB}
              className="px-3 py-1 border border-white rounded-3xl text-white text-4xl mr-8"
            >
              Next!
            </button>
          </div>
        </div>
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
          <div className="h-3/6 w-3/6 mx-auto">
            <Map
              defaultZoom={model.googleMapsApi.zoomLevel}
              defaultCenter={model.googleMapsApi.startPosition}
              mapId="3ce52881d2e202b2"
              onCameraChanged={changedCameraACB}
              options={{
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
              }}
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

  function closeACB() {
    return onClose();
  }
}
