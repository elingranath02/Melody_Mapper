import { observable } from "mobx";

export const spotifyModel = observable({
    spotifyToken : "",
    topTracksUri : {},
    topTracksJson: {},
    device_id : null,
    isLoggedIn : false,
    spotifyIds: {},
    currentSpotifyId: null,
    player: null,
    playerInstance: null,
    currentSong: null,
    newSong: null,
    isActive: false,
    isPlaying: false,
    firstSong: true,

    updateCurrentSpotifyId(id){
      this.currentSpotifyId = id;
        if(!id || id === this.currentSpotifyId){
          console.log("nuvarande currentSpotifyId:", this.currentSpotifyId);
            return;
        }
        this.currentSpotifyId = id;
        console.log("nuvarande currentSpotifyId:", this.currentSpotifyId);
    },

    updateSpotifyToken(token){
      this.spotifyToken = token;
    },

    updateIsLoggedIn(state){
      this.isLoggedIn = state;

    },

    updateSpotifyIds(ids){
      this.spotifyIds = ids;
    },

    updatePlayer(player){
      this.player = player;

    },

    updatePlayerInstance(playerInstance){
      this.playerInstance = playerInstance;

    },

    updateIsPlaying(playing){
      this.isPlaying = playing;
    },

    updateFirstSong(firstSong){
      this.firstSong = firstSong
    },

    updateDeviceId(deviceId){
      this.device_id = deviceId;
    },

    updateTopTracksUri(uri){
      this.topTracksUri = uri;
    },

    updateTopTracksJson(json){
      this.topTracksJson = json;
    },

    updateNewSong(song){
      this.newSong = song;
    },


    

handleTogglePlay(){

    togglePlay = () => {
    if (!this.player || !this.device_id) {
      console.error("Player or device ID is not available.");
      return;
    }

    if (this.isPlaying) {
      this.paused();
  
    } else {
        this.play();
        
      }
    }
},

getTopTracksFromId(){
  console.log("before function call",this.currentSpotifyId);
    this.getTopTracks();
},

paused () {
  fetch(`https://api.spotify.com/v1/me/player/pause?device_id=${this.device_id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${this.spotifyToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      device_ids: [this.device_id],
      play: false,
    })
  }).then(() => {
    console.log("Playback paused!");
    this.isPlaying = false;
  });
},

play ()  {
   /* this.player.resume().then(() => {
        console.log('Resumed!');
        this.isPlaying = true;
      });*/

      fetch(`https://api.spotify.com/v1/me/player/play?device_id=${this.device_id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${this.spotifyToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          device_ids: [this.device_id],
          play: true,
        })
      }).then(() => {
        console.log("Playback paused!");
        this.isPlaying = true;
        console.log("HEYYO:_ " ,spotifyModel.isPlaying )
      });
    },



getTopTracks() {
  console.log("Getting top tracks, id:", this.currentSpotifyId);
  console.log("TOKEN: ", this.spotifyToken );
  console.log("device id", this.device_id);

  fetch('https://api.spotify.com/v1/artists/' + [this.currentSpotifyId] + '/top-tracks', {
    method: "GET",
    headers: {
      Authorization: `Bearer ${this.spotifyToken}`,
      "Content-Type": "application/json",
    }
  })
  .then(response => response.json())
    .then(data => {
      console.log("track:", data.track.uri);
      this.topTracksUri = data.tracks.map(track => track.uri);
      this.topTracksJson = JSON.stringify(this.topTracksUri);
      localStorage.setItem('topTracks', this.topTracksJson);
      console.log('Top tracks saved to localStorage:', this.topTracksJson);

    return fetch(`https://api.spotify.com/v1/me/player/shuffle?state=true&device_id=${this.device_id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${this.spotifyToken}`,
      "Content-Type": "application/json",
    }
  }).then(() => this.topTracksUri);
})
.then(topTracksUri => {
  return fetch(
    `https://api.spotify.com/v1/me/player/play?device_id=${this.device_id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${this.spotifyToken}`,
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
    this.firstSong = true;
    this.isPlaying = true;
    return fetch('https://api.spotify.com/v1/me/player/currently-playing', {
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.spotifyToken}`,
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
    this.newSong = data.item.uri;
    console.log("NEW SONG",this.newSong)
  } else {
    console.log('No track is currently playing.');
  }
})
.catch(error => {
  console.error('Error fetching top tracks or starting playback:', error);
});
}
    
});