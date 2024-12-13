


//const [player, setPlayer] = useState(null);
  //const [deviceId, setDeviceId] = useState(null); // enhetens ID för att kunna spela i webläsaren???
  //const [isPlaying, setIsPlaying] = useState(false); // Spelas musik?
  //const [artist, setArtist] = useState("");
  //const [currentSong, setCurrentSong]=useState("");
  //const[newSong, setNewSong] = useState ("");

  //const tempArtist= '6LuN9FCkKOj5PcnpouEgny';

    export const paused = () => {
      fetch(`https://api.spotify.com/v1/me/player/pause?device_id=${spotifyModel.device_id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${spotifyModel.spotifyToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          device_ids: [spotifyModel.device_id],
          play: false,
        })
      }).then(() => {
        console.log("Playback paused!");
        spotifyModel.isPlaying = false;
      });
    }
  
    export const play = () => {
        spotifyModel.player.resume().then(() => {
            console.log('Resumed!');
            spotifyModel.isPlaying = true;
          });
    }
  

  export const getTopTracks = (props) => {
      console.log("Getting top tracks");
      console.log("id:", props.spotifyModel.currentSpotifyId);
      fetch('https://api.spotify.com/v1/artists/' +[spotifyModel.currentSpotifyId]+'/top-tracks', {
        method: "GET",
        headers: {
          Authorization: `Bearer ${spotifyModel.spotifyToken}`,
          "Content-Type": "application/json",
        }
      })
        .then(response => response.json())
        .then(data => {
          spotifyModel.topTracksUri = data.tracks.map(track => track.uri);
          spotifyModel.topTracksJson = JSON.stringify(spotifyModel.topTracksUri);
          localStorage.setItem('topTracks', spotifyModel.topTracksJson);
          console.log('Top tracks saved to localStorage:', spotifyModel.topTracksJson);

        return fetch(`https://api.spotify.com/v1/me/player/shuffle?state=true&device_id=${spotifyModel.device_id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${spotifyModel.spotifyToken}`,
          "Content-Type": "application/json",
        }
      }).then(() => spotifyModel.topTracksUri);
    })
    .then(topTracksUri => {
      return fetch(
        `https://api.spotify.com/v1/me/player/play?device_id=${spotifyModel.device_id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${spotifyModel.spotifyToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
          uris: topTracksUri,
          }),
        }
      );
    })
    .then(response => {
      if (response.ok) {
        console.log("Playback started!");
        spotifyModel.isPlaying = true;
        return fetch('https://api.spotify.com/v1/me/player/currently-playing', {
          method: "GET",
          headers: {
            Authorization: `Bearer ${spotifyModel.spotifyToken}`,
            "Content-Type": "application/json",
          }
        });
      } else {
        throw new Error("Failed to start playback");
      }
    })
    .then(response => response.json())
    .then(data => {
      if (data && data.item && data.item.uri) {
        console.log('Currently playing track URI:', data.item.uri)
        spotifyModel.newSong = data.item.uri;
        console.log("NEW SONG",spotifyModel.newSong)
      } else {
        console.log('No track is currently playing.');
      }
    })
    .catch(error => {
      console.error('Error fetching top tracks or starting playback:', error);
    });
}


