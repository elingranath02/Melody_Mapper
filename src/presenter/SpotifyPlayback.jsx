import React, { useEffect } from "react";

function SpotifyPlayback({ spotifyToken }) {
  useEffect(() => {
    window.onSpotifyWebPlaybackSDKReady = () => {
      const player = new Spotify.Player({
        name: "Web Playback SDK Quick Start Player",
        getOAuthToken: (cb) => {
          cb(spotifyToken);
        },
        volume: 0.5,
      });

      player.addListener("ready", ({ device_id }) => {
        console.log("Ready with Device ID", device_id);

        // Ställ in enheten som aktiv och starta uppspelning
        fetch(`https://api.spotify.com/v1/me/player`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${spotifyToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            device_ids: [device_id],
            play: true,
          }),
        })
          .then((response) => {
            if (response.ok) {
              console.log("Device set as active!");
              return fetch(
                `https://api.spotify.com/v1/me/player/play?device_id=${device_id}`,
                {
                  method: "PUT",
                  headers: {
                    Authorization: `Bearer ${spotifyToken}`,
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    uris: ["spotify:track:7LMtp4HBhWLQ2P2POPn6li"], // Lägg till en Spotify URI
                  }),
                }
              );
            } else {
              throw new Error("Failed to set active device");
            }
          })
          .then(() => {
            console.log("Playback started!");
          })
          .catch((error) => {
            console.error(error);
          });
      });

      player.addListener("not_ready", ({ device_id }) => {
        console.log("Device ID has gone offline", device_id);
      });

      player.connect();
    };

    const script = document.createElement("script");
    script.src = "https://sdk.scdn.co/spotify-player.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [spotifyToken]);

  return (
    <div>
      <h1>Spotify Web Playback SDK Quick Start</h1>
      <button id="togglePlay">Toggle Play</button>
    </div>
  );
}

export default SpotifyPlayback;
