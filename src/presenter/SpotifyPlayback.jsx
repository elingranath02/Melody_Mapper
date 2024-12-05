import React, { useEffect, useState } from "react";


function SpotifyPlayback({ spotifyToken }) {
  const [player, setPlayer] = useState(null); 
  const [deviceId, setDeviceId] = useState(null); // enhetens ID för att kunna spela i webläsaren???
  const [isPlaying, setIsPlaying] = useState(false); // Spelas musik?
  const [artist, setArtist] = useState("");
  const [currentSong, setCurrentSong]=useState("");
  const[newSong, setNewSong] = useState ("");

  const tempArtist= '6LuN9FCkKOj5PcnpouEgny';

  useEffect(() => {
    window.onSpotifyWebPlaybackSDKReady = () => {
      const playerInstance = new Spotify.Player({
        name: "Web Playback SDK Quick Start Player",
        getOAuthToken: (cb) => {
          cb(spotifyToken);
        },
        volume: 0.5,
      });

      setPlayer(playerInstance); 

      playerInstance.addListener("ready", ({ device_id }) => {
        console.log("Ready with Device ID", device_id);
        setDeviceId(device_id); 
      });

      playerInstance.addListener("not_ready", ({ device_id }) => {
        console.log("Device ID has gone offline", device_id);
      });

      playerInstance.addListener("player_state_changed", (state) => {
        if (state) {
          setIsPlaying(!state.paused);
        }
      });

      playerInstance.connect();
    };

    const script = document.createElement("script");
    script.src = "https://sdk.scdn.co/spotify-player.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [spotifyToken]);

  
  const handleTogglePlay = () => {
    if (!player || !deviceId) {
      console.error("Player or device ID is not available.");
      return;
    }

    if (isPlaying) {
      fetch(`https://api.spotify.com/v1/me/player/pause?device_id=${deviceId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${spotifyToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          device_ids: [deviceId],
          play: false,
        })
      }).then(() => {
        console.log("Playback paused!");
        setIsPlaying(false); 
        setCurrentSong(currentSong);
        console.log("CurrentSong: ", currentSong);

      });
  
    } else {
          player.resume().then(() => {
            console.log('Resumed!');
            setIsPlaying(true);
          }); 
      }
    }
  

    const getNewSong =() => {
      console.log("Getting top tracks");
      fetch('https://api.spotify.com/v1/artists/' +[tempArtist]+'/top-tracks', {
        method: "GET",
        headers: {
          Authorization: `Bearer ${spotifyToken}`,
          "Content-Type": "application/json",
        }
      })
        .then(response => response.json())
        .then(data => {
          const topTracksUri = data.tracks.map(track => track.uri);
          const topTracksJson = JSON.stringify(topTracksUri);
          localStorage.setItem('topTracks', topTracksJson);
          console.log('Top tracks saved to localStorage:', topTracksJson);

          return fetch(`https://api.spotify.com/v1/me/player/shuffle?state=true&device_id=${deviceId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${spotifyToken}`,
          "Content-Type": "application/json",
        }
      }).then(() => topTracksUri);
    })
    .then(topTracksUri => {
      return fetch(
        `https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${spotifyToken}`,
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
        setIsPlaying(true);
        return fetch('https://api.spotify.com/v1/me/player/currently-playing', {
          method: "GET",
          headers: {
            Authorization: `Bearer ${spotifyToken}`,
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
        setNewSong(newSong)
        console.log("NEW SONG",newSong)
      } else {
        console.log('No track is currently playing.');
      }
    })
    .catch(error => {
      console.error('Error fetching top tracks or starting playback:', error);
    });
}

  return (
    <div>
      <h1>Spotify Web Playback SDK Quick Start</h1>
      <button onClick={getNewSong} className="px-3 py-1 border border-black rounded-3xl text-4xl" >New song</button>
      <button onClick={handleTogglePlay} className="px-3 py-1 border border-black rounded-3xl text-4xl">
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
}

export default SpotifyPlayback;


function getTopTracks(){
  spotifyApi.getArtistTopTracks('25u4wHJWxCA9vO0CzxAbK7', 'SE').then((response) => {
      console.log(response);
      setArtistTopTracks(response.tracks)  

      const topTracksJson = JSON.stringify(response.tracks.id);
      localStorage.setItem('topTracks', topTracksJson);

      return topTracksUri = topTracksJson;
  })

}