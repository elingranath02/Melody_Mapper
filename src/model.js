import { observable } from "mobx";
import {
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

export const model = observable({
	email: null,
	accessToken: null,
	highScores: {
		swe: null,
		world: null,
		usa: null,
	},

	setCurrentEmail(email) {
		this.email = email;
	},

	setCurrentAccessToken(accessToken) {
		this.accessToken = accessToken;
	},

	setHighScore(highScore, country) {
		if (country === "swe") {
			this.highScore.swe = highScore;
		} else if (country === "usa") {
			this.highScores.usa = highScore;
		} else if (country === "world") {
			this.highScores.world = highScore;
		}

		console.log("Highscore" + country + " set: " + score);
	},

	logOutUser() {
		this.email = null;
		this.accessToken = null;
		this.highScore = {
			world: null,
			swe: null,
			usa: null,
		};
		this.spotifyApi.isLoggedIn = false,
		signOutUser();
	},

	gameLogic: {
		currentDistance: null,
		currentScore: null,
		totalScore: null,
		currentGameMode: null,

		updateTotalScore(score) {
			this.totalScore = this.totalScore + score;
		},

		clearGame(){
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
			if (!firstFetch) {
				console.log("error, generate new artist");
			}
			const numberOfLoops = this.indexes.size + number;
			let maxI = 0;

			while (this.indexes.size < numberOfLoops || maxI > 20) {
				const randomIndex = Math.floor(
					Math.random() * this.currentArtistList.length
				);
				console.log("index:", randomIndex);
				maxI++;
				if (!this.startIndexes.has(randomIndex)) {
					this.indexes.add(randomIndex);
				}
			}

			console.log("set:", this.indexes);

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
			console.log(
				"new current artist and spotifyId",
				model.spotifyApi.currentSpotifyId
			);
			this.shiftSearchParams();
			model.spotifyApi.shiftSpotifyIds();
			this.shiftIndexes();
			console.log("removed that artist and id from searchparams");
		},

		async doSearch() {
			console.log("Search for artist: ", this.currentArtistName);
			await resolveWikiPromise(
				searchArtistId(this.currentArtistName),
				this.searchArtistIdPromiseState
			);
			console.log("first fetch done!", this.searchArtistIdPromiseState.data);
			if (!this.searchArtistIdPromiseState.data) {
				this.generateIndex(1, false);
				return;
			}
			this.currentArtistId = this.searchArtistIdPromiseState.data;

			await resolveWikiPromise(
				searchBirthPlaceId(this.currentArtistId),
				this.searchBirthPlaceIdPromiseState
			);
			console.log(
				"second fetch done!",
				this.searchBirthPlaceIdPromiseState.data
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
			console.log(
				"third fetch done!",
				this.searchBirthPlaceNamePromiseState.data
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
			console.log("added:", this.currentBirthPlaceName, "to places names");

			await resolveWikiPromise(
				searchLongAndLat(this.currentBirthPlaceNameId),
				this.searchLongAndLatPromiseState
			);
			if (!this.searchLongAndLatPromiseState.data) {
				this.generateIndex(1, false);
				return;
			}

			console.log("fourth fetch done!", this.searchLongAndLatPromiseState.data);
			this.currentLongAndLat.lat = this.searchLongAndLatPromiseState.data.lat;
			this.currentLongAndLat.lng = this.searchLongAndLatPromiseState.data.long;
			console.log(
				"current Long and Lat:",
				this.currentLongAndLat.lng,
				this.currentLongAndLat.lat
			);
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

		updateCurrentSpotifyId(id) {
			this.currentSpotifyId = id;
			if (!id || id === this.currentSpotifyId) {
				console.log("nuvarande currentSpotifyId:", this.currentSpotifyId);
				return;
			}
			this.currentSpotifyId = id;
			console.log("nuvarande currentSpotifyId:", this.currentSpotifyId);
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
	},

	firebase: {
		signUpWithEmailAndPassword(email, password) {
			signUpWithEmail(email, password)
				.then((promise) => {
					this.signInWithEmailAndPassword(email, password);
				})
				.catch((error) => {
					const errorCode = error.code;
					const errorMessage = error.message;
					console.log(errorCode, errorMessage);
				});
		},

		signInWithEmailAndPassword(email, password) {
			signInWithEmail(email, password)
				.then((promise) => {
					const user = promise.user;
					model.setCurrentAccessToken(user.accessToken);
					model.setCurrentEmail(user.email);
				})
				.catch((error) => {
					console.error("Error during sign-in: ", error);
				});
		},

		initiateGoogleAuthentication() {
			googleAuthentication()
				.then(({ email, accessToken }) => {
					model.setCurrentAccessToken(accessToken);
					model.setCurrentEmail(email);
				})
				.catch((error) => {
					console.error("Failed to initiate Google authentication:", error);
				});
		},
	},
});
