import { Map, APIProvider, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";

export function ResultView ({ wikiModel, getNewSong}) {

  if(!wikiModel.searchParams){
    return <div><div>Total score: {wikiModel.totalScore}</div></div>
  }
  else if(wikiModel.currentScore && wikiModel.currentBirthPlaceName && wikiModel.currentDistance && wikiModel.totalScore && wikiModel.currentArtistName){
    return (
      <div>
          <div>Score: {wikiModel.currentScore}</div>
          <div>Distance from {wikiModel.currentBirthPlaceName}: {wikiModel.currentDistance}</div>
          <div>Artist: {wikiModel.currentArtistName}</div>
          <div>Total score: {wikiModel.totalScore}</div>
          <button onClick={nextSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">Next!</button>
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

  function nextSongACB(){
    return getNewSong();
  }

  function showMap(){
    if(wikiModel.currentLongAndLat && wikiModel.currentPlayerLongAndLat){
      return ( <APIProvider /* apiKey="AIzaSyDpBGBlT3a62Wv-5P5aWbLjHXVj3mEMLi8" */ onLoad={loadedACB}>
        <div style={{height:"500px", width:"80%"}}>
            <Map
            defaultZoom={wikiModel.zoomLevel}
            defaultCenter={wikiModel.startPosition}
            mapId='3ce52881d2e202b2'
            onCameraChanged={changedCameraACB}>
              <AdvancedMarker
            position={wikiModel.currentLongAndLat}>
                <Pin
                background={'#0f9d58'}
                borderColor={'#006425'}
                glyphColor={'#60d98f'}>
                </Pin>
            </AdvancedMarker>
            <AdvancedMarker
            position={wikiModel.currentPlayerLongAndLat}>
                <Pin
                /*background={'#0f9d58'}
                borderColor={'#006425'}
                glyphColor={'#60d98f'}*/>
                </Pin>
            </AdvancedMarker>
            </Map>
        </div>
    </APIProvider>);

      
    }
  }
  function loadedACB(){
    console.log("Map was loaded");
  }

  function changedCameraACB(event){
    console.log(
        "Camera changed:",
        event.detail.center,
        "Zoom:",
        event.detail.zoom)
};

  }