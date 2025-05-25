import { observable, reaction } from "mobx";
import {
  convertEmailToFirebaseId,
  googleAuthentication,
  signInWithEmail,
  signOutUser,
  signUpWithEmail,
} from "./firebaseSource";
import { resolveWikiPromise } from "./wikiResolvePromise";
import {
  searchArtistId,
  searchBirthPlaceId,
  searchBirthPlaceName,
  searchLongAndLat,
} from "./wikiSource";
import { get, ref, set } from "firebase/database";
import { db, auth } from "./firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

export const model = observable({
  email: null,
  accessToken: null,
  alias: null,
  highScores: {
    swe: null,
    world: null,
    usa: null,
  },

  setCurrentEmail(email) {
    this.email = email;

    if (this.alias === "") {
      this.alias = email;
    }
  },

  setCurrentAccessToken(accessToken) {
    this.accessToken = accessToken;
  },

  setAlias(alias) {
    this.alias = alias;
  },

  setHighScore(highScore, country) {
    if (!Number.isInteger(highScore) || highScore < 0) {
      return;
    }
    this.highScores[country] = highScore;
  },

  verifyNewHighScore(newScore, country) {
    if (newScore > this.highScores[country]) {
      return true;
    }
    return false;
  },

  gameLogic: {
    currentDistance: null,
    currentScore: null,
    totalScore: null,
    currentGameMode: null,

    updateTotalScore(score) {
      this.totalScore = this.totalScore + score;
    },

    clearGame() {
      model.wikiDataApi.indexes = new Set();
      model.spotifyApi.isActive = false;
      this.totalScore = null;
      model.spotifyApi.firstSong = true;
    },
  },

  googleMapsApi: {
    startPosition: {},
    zoomLevel: null,
  },

  wikiDataApi: {
    artists: {},
    searchParams: [],
    placesNames: [],
    placesCoordinates: [],
    startIndexes: new Set(),
    indexes: new Set(),
    currentArtistList: [],
    currentArtistName: null,
    currentArtistId: null,
    currentBirthPlaceId: null,
    currentBirthPlaceName: null,
    currentBirthPlaceNameId: null,
    currentLongAndLat: { lat: null, lng: null },
    currentPlayerLongAndLat: {},
    searchArtistIdPromiseState: {},
    searchBirthPlaceIdPromiseState: {},
    searchBirthPlaceNamePromiseState: {},
    searchLongAndLatPromiseState: {},

    addToPlacesNames(name) {
      this.placesNames = [...this.placesNames, name];
    },

    addToPlacesCoordinates(longAndLat) {
      this.placesCoordinates = [...this.placesCoordinates, longAndLat];
    },

    shiftSearchParams() {
      this.searchParams.shift();
    },

    shiftIndexes() {
      this.indexes = new Set([...this.indexes].slice(1));
    },

    generateIndex(number, firstFetch) {
      const numberOfLoops = this.indexes.size + number;
      let maxI = 0;

      while (this.indexes.size < numberOfLoops || maxI > 20) {
        const randomIndex = Math.floor(
          Math.random() * this.currentArtistList.length
        );

        maxI++;
        if (!this.startIndexes.has(randomIndex)) {
          this.indexes.add(randomIndex);
        }
      }

      if (firstFetch) {
        this.startIndexes = this.indexes;
      }

      const arrayIndexes = Array.from(this.indexes);

      this.artists = arrayIndexes.map(
        (index) => this.currentArtistList[index].name
      );

      this.searchParams = this.artists;

      model.spotifyApi.spotifyIds = arrayIndexes.map(
        (index) => this.currentArtistList[index].spotifyId
      );

      if (!firstFetch) {
        this.nextArtistAndId();
        this.doSearch();
        return;
      } else if (firstFetch) {
        this.nextArtistAndId();
        return;
      }
    },

    nextArtistAndId() {
      this.currentArtistName = this.searchParams[0];
      model.spotifyApi.currentSpotifyId = model.spotifyApi.spotifyIds[0];
      this.shiftSearchParams();
      model.spotifyApi.shiftSpotifyIds();
      this.shiftIndexes();
    },

    async doSearch() {
      await resolveWikiPromise(
        searchArtistId(this.currentArtistName),
        this.searchArtistIdPromiseState
      );
      if (!this.searchArtistIdPromiseState.data) {
        this.generateIndex(1, false);
        return;
      }
      this.currentArtistId = this.searchArtistIdPromiseState.data;

      await resolveWikiPromise(
        searchBirthPlaceId(this.currentArtistId),
        this.searchBirthPlaceIdPromiseState
      );

      if (!this.searchBirthPlaceIdPromiseState.data) {
        this.generateIndex(1, false);
        return;
      }
      this.currentBirthPlaceId = this.searchBirthPlaceIdPromiseState.data;

      await resolveWikiPromise(
        searchBirthPlaceName(this.currentBirthPlaceId),
        this.searchBirthPlaceNamePromiseState
      );

      if (!this.searchBirthPlaceNamePromiseState.data) {
        this.generateIndex(1, false);
        return;
      }
      this.currentBirthPlaceNameId =
        this.searchBirthPlaceNamePromiseState.data.id;
      this.currentBirthPlaceName =
        this.searchBirthPlaceNamePromiseState.data.name;
      this.addToPlacesNames(this.currentBirthPlaceName);

      await resolveWikiPromise(
        searchLongAndLat(this.currentBirthPlaceNameId),
        this.searchLongAndLatPromiseState
      );
      if (!this.searchLongAndLatPromiseState.data) {
        this.generateIndex(1, false);
        return;
      }

      this.currentLongAndLat.lat = this.searchLongAndLatPromiseState.data.lat;
      this.currentLongAndLat.lng = this.searchLongAndLatPromiseState.data.long;

      this.addToPlacesCoordinates(this.currentLongAndLat);
    },
  },

  spotifyApi: {
    spotifyToken: "",
    topTracksUri: {},
    topTracksJson: {},
    device_id: null,
    isLoggedIn: false,
    spotifyIds: {},
    currentSpotifyId: null,
    player: null,
    playerInstance: null,
    currentSong: null,
    newSong: null,
    isActive: false,
    isPlaying: false,
    firstSong: true,

    initializePlayer() {
      if (!this.spotifyToken) {
        const savedToken = localStorage.getItem("spotifyToken");
        if (savedToken) {
          this.updateSpotifyToken(savedToken);
          this.updateIsLoggedIn(true);
        } else {
          console.log("No Spotify token available");
          return;
        }
      }

      if (window.Spotify) {
        this.setupPlayer();
      } else {
        window.onSpotifyWebPlaybackSDKReady = () => this.setupPlayer();

        if (!document.getElementById("spotify-player-script")) {
          const script = document.createElement("script");
          script.id = "spotify-player-script";
          script.src = "https://sdk.scdn.co/spotify-player.js";
          script.async = true;
          document.body.appendChild(script);
        }
      }
    },

    setupPlayer() {
      const playerInstance = new Spotify.Player({
        getOAuthToken: (cb) => {
          cb(this.spotifyToken);
        },
        volume: 0.5,
      });

      this.playerInstance = playerInstance;
      this.player = playerInstance;

      playerInstance.addListener("ready", ({ device_id }) => {
        this.device_id = device_id;

        if (this.spotifyToken) {
          localStorage.setItem("spotifyToken", this.spotifyToken);
        }
      });

      playerInstance.addListener("player_state_changed", (state) => {
        if (state) {
          this.isPlaying = !state.paused;
        }
      });

      playerInstance.connect();
    },

    handleExpiredToken() {
      localStorage.removeItem("spotifyToken");
      this.spotifyToken = "";
      this.isLoggedIn = false;
      this.device_id = null;
      this.player = null;
      this.playerInstance = null;
      this.isPlaying = false;
    },

    async playNewSong() {
      this.firstSong = false;
      const artistId = this.currentSpotifyId;
      const token = this.spotifyToken;
      const deviceId = this.device_id;

      const res = await fetch(
        `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=SE`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status === 401) {
        this.handleExpiredToken();
        return;
      }

      const { tracks } = await res.json();

      const uris = tracks.map((t) => t.uri);
      const index =
        parseInt(localStorage.getItem("lastPlayedIndex") || "0", 10) %
        uris.length;
      const nextUri = uris[index];
      localStorage.setItem("lastPlayedIndex", (index + 1).toString());

      const playRes = await fetch(
        `https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ uris: [nextUri] }),
        }
      );

      if (playRes.status === 401) {
        this.handleExpiredToken();
        return;
      }

      this.isPlaying = true;
      this.newSong = nextUri;
    },

    updateCurrentSpotifyId(id) {
      this.currentSpotifyId = id;
      if (!id || id === this.currentSpotifyId) {
        return;
      }
      this.currentSpotifyId = id;
    },

    updateSpotifyToken(token) {
      this.spotifyToken = token;
    },

    updateIsLoggedIn(state) {
      this.isLoggedIn = state;
    },

    updateSpotifyIds(ids) {
      this.spotifyIds = ids;
    },

    updatePlayer(player) {
      this.player = player;
    },

    updatePlayerInstance(playerInstance) {
      this.playerInstance = playerInstance;
    },

    updateIsPlaying(playing) {
      this.isPlaying = playing;
    },

    updateDeviceId(deviceId) {
      this.device_id = deviceId;
    },

    updateTopTracksUri(uri) {
      this.topTracksUri = uri;
    },

    updateTopTracksJson(json) {
      this.topTracksJson = json;
    },

    updateNewSong(song) {
      this.newSong = song;
    },

    shiftSpotifyIds() {
      this.spotifyIds.shift();
    },

    resumePlayback() {
      this.player.resume().then(() => {
        this.isPlaying = true;
      });
    },

    pausePlayback() {
      this.player.pause().then(() => {
        this.isPlaying = false;
      });
    },
  },

  firebase: {
    PATH: "users/",
    DEFAULT_VALUES: (email) => ({
      userAlias: email,
      topScores: {
        swe: 0,
        world: 0,
        usa: 0,
      },
    }),

    initAuthListener() {
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          const token = await user.getIdToken();
          model.setCurrentEmail(user.email);
          model.setCurrentAccessToken(token);
          model.firebase.connectToFirebase();
        } else {
          model.firebase.logOutUser();
        }
      });
    },

    async signUpWithEmailAndPassword(email, password) {
      try {
        const user = await signUpWithEmail(email, password);
        if (user) {
          await this.signInWithEmailAndPassword(email, password);
        }
      } catch (error) {
        throw error;
      }

      model.setCurrentAccessToken(user.accessToken);
      model.setCurrentEmail(user.email);

      localStorage.setItem("email", user.email);
      localStorage.setItem("accessToken", user.accessToken);
    },

    checkPersistentLogin() {
      const savedEmail = localStorage.getItem("email");
      const savedToken = localStorage.getItem("accessToken");

      if (savedEmail && savedToken) {
        this.setCurrentEmail(savedEmail);
        this.setCurrentAccessToken(savedToken);
        this.firebase.connectToFirebase();
        return true;
      }
      return false;
    },

    async logOutUser() {
      this.email = null;
      this.accessToken = null;
      this.highScores = {
        world: null,
        swe: null,
        usa: null,
      };

      localStorage.removeItem("email");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("spotifyToken");

      await signOutUser();
    },

    async signInWithEmailAndPassword(email, password) {
      try {
        const promise = await signInWithEmail(email, password);
        const user = promise.user;
        if (user) {
          model.setCurrentAccessToken(user.accessToken);
          model.setCurrentEmail(user.email);
          model.firebase.connectToFirebase(reaction);
        }
      } catch (error) {
        throw error;
      }
    },

    async initiateGoogleAuthentication() {
      try {
        const { email, accessToken } = await googleAuthentication();

        if (email && accessToken) {
          model.setCurrentAccessToken(accessToken);
          model.setCurrentEmail(email);
          model.firebase.connectToFirebase(reaction);
        }
      } catch (error) {
        throw error;
      }
    },

    readUserDataFromFirebase() {
      const firebaseId = convertEmailToFirebaseId(model.email);

      return get(ref(db, this.PATH + "/" + firebaseId)).then((snapshot) => {
        if (snapshot.exists()) {
          return snapshot.val();
        } else {
          set(
            ref(db, this.PATH + "/" + firebaseId),
            this.DEFAULT_VALUES(model.email)
          );
          return this.DEFAULT_VALUES(model.email);
        }
      });
    },

    readAllUsersFromFirebase() {
      return get(ref(db, this.PATH)).then((snapshot) => {
        if (snapshot.exists()) {
          return snapshot.val();
        } else {
          return null;
        }
      });
    },

    async persistanceToModel() {
      const data = await this.readUserDataFromFirebase();
      model.setAlias(data.userAlias);
      model.setHighScore(data.topScores.swe, "swe");
      model.setHighScore(data.topScores.usa, "usa");
      model.setHighScore(data.topScores.world, "world");
    },

    modelToPersistance() {
      return {
        userAlias: model.alias,
        topScores: model.highScores,
      };
    },

    saveToFirebase() {
      if (model.email && model.accessToken) {
        const firebaseId = convertEmailToFirebaseId(model.email);
        set(ref(db, this.PATH + "/" + firebaseId), this.modelToPersistance());
      }
    },

    async connectToFirebase() {
      if (!model.email || !model.accessToken) {
        return;
      }

      function getModelStateACB() {
        return [model.alias, { ...model.highScores }];
      }

      function onModelChangeACB() {
        this.saveToFirebase();
      }

      await this.persistanceToModel();
      reaction(getModelStateACB, onModelChangeACB.bind(this));
    },
  },
});
