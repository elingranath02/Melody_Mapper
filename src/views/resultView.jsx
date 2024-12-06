


export function ResultView (props) {

return (
    <div>
        <div>Score: {}</div>
        <div>Distance from {props.wikiModel.currentBirthPlaceName}: {props.wikiModel.currentDistance}</div>
        <div>Artist: {props.wikiModel.currentArtistName}</div>
        <div>Total score: {props.wikiModel.totalScore}</div>
        <button onCLick={nextSongACB}>Next song!</button>
    </div>

  );

  function nextSongACB(){
    return props.getNewSong();
  }

  }