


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
          <button onClick={nextSongACB}>Next song!</button>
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

  }