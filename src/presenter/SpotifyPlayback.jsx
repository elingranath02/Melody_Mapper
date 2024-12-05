import React, { useEffect, useState } from "react";

function SpotifyPlayback({ spotifyToken }) {
  const [player, setPlayer] = useState(null); 
  const [deviceId, setDeviceId] = useState(null); // enhetens ID för att kunna spela i webläsaren???
  const [isPlaying, setIsPlaying] = useState(false); // Spelas musik?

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
      console.log("Pausing playback...");
      fetch('https://api.spotify.com/v1/me/player/pause', {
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
    })
    } else {
      console.log("Starting playback...");
      fetch(`https://api.spotify.com/v1/me/player`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${spotifyToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          device_ids: [deviceId],
          play: true,
        }),
      })
        .then((response) => {
          if (response.ok) {
            console.log("Device set as active!");
            return fetch(
              `https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`,
              {
                method: "PUT",
                headers: {
                  Authorization: `Bearer ${spotifyToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  uris: ["spotify:track:7LMtp4HBhWLQ2P2POPn6li"],
                }),
              }
            );
          } else {
            throw new Error("Failed to set active device");
          }
        })
        .then(() => {
          console.log("Playback started!");
          setIsPlaying(true); 
        })
        .catch((error) => {
          console.error("Error starting playback:", error);
        });
    }
  };

  return (
    <div>
      <h1>Spotify Web Playback SDK Quick Start</h1>
      <button onClick={handleTogglePlay}>
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
}

export default SpotifyPlayback;
