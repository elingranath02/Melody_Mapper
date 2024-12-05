//import { getSpotifyToken } from "./spotifySource"
import { useEffect, useState } from "react";
import { paused,play,getTopTracks } from "./spotifySource";

export const spotifyModel = {
    spotifyToken : "",
    topTracksUri : {},
    topTracksJson: {},
    device_id : "",
    isLoggedIn : false,
    spotifyIds: {},
    currentSpotifyId: null,
    isPlaying: false,
    player: null,
    playerInstance: null,
    currentSong: null,
    newSong: null,

    setDevice(){

        //const [player, setPlayer] = useState(null); 
        //const [deviceId, setDeviceId] = useState(null); // enhetens ID för att kunna spela i webläsaren???
        //const [isPlaying, setIsPlaying] = useState(false); // Spelas musik?
        //const [artist, setArtist] = useState("");
        //const [currentSong, setCurrentSong]=useState("");
        //const[newSong, setNewSong] = useState ("");

        useEffect(() => {
         window.onSpotifyWebPlaybackSDKReady = () => {
            this.playerInstance = new Spotify.Player({
                name: "Web Playback SDK Quick Start Player",
                getOAuthToken: (cb) => {
                cb(this.spotifyToken);
                },
                volume: 0.5,
            });

            this.player = this.playerInstance;
        
            this.playerInstance.addListener("ready", ({ device_id }) => {
                console.log("Ready with Device ID", device_id);
                this.device_id = device_id; 
            });
        
            this.playerInstance.addListener("not_ready", ({ device_id }) => {
                console.log("Device ID has gone offline", device_id);
            });
        
            this.playerInstance.addListener("player_state_changed", (state) => {
                if (state) {
                this.isPlaying = !state.paused;
                }
            });
        
            this.playerInstance.connect();
        };
    
        const script = document.createElement("script");
        script.src = "https://sdk.scdn.co/spotify-player.js";
        script.async = true;
        document.body.appendChild(script);
    
        return () => {
          document.body.removeChild(script);
        };
      }, [this.spotifyToken]);
    },

    

handleTogglePlay(){

    const togglePlay = () => {
    if (!this.player || !this.device_id) {
      console.error("Player or device ID is not available.");
      return;
    }

    if (this.isPlaying) {
      paused();
  
    } else {
        play();
         
      }
    }
},

getTopTracksFromId(){

    getTopTracks(this.currentSpotifyId)
    
}
    
}