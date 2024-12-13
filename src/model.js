import {
	searchArtistId,
	searchBirthPlaceId,
	searchBirthPlaceName,
	searchLongAndLat,
} from "./wikiSource";
import { resolveWikiPromise } from "./wikiResolvePromise";
import { observable } from "mobx";
import {
	googleAuthentication,
	signUpWithEmail,
	signInWithEmail,
} from "./firebaseSource";

export const model = observable({
	email: null,
	accessToken: null,
	highScores: {
		world: null,
		swe: null,
		usa: null,
	},

	setCurrentEmail(email) {
		this.email = email;
	},

	clearUser() {
		this.email = null;
		this.accessToken = null;
		this.highScore = {
			world: null,
			swe: null,
			usa: null,
		};
	},

	setCurrentAccessToken(accessToken) {
		this.accessToken = accessToken;
	},

	setHighScore(highScore) {
		this.highScore = highScore;
		console.log("Highscore set: " + score);
	},

	gameLogic: {
		currentDistance: null,
		currentScore: null,
		totalScore: null,
		currentGameMode: null,

		updateTotalScore(score) {
			this.totalScore = this.totalScore + score;
		},
	},

	googleMapsApi: {
		startPosition: {},
		zoomLevel: null,
	},

	wikiDataApi: {
		artists: {},
		searchParams: {},
		placesNames: [],
		placesCoordinates: [],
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

		async doSearch() {
			console.log("DOSEARCH START");
			await resolveWikiPromise(
				searchArtistId(this.currentArtistName),
				this.searchArtistIdPromiseState
			);
			console.log("first fetch done!", this.searchArtistIdPromiseState.data);
			this.currentArtistId = this.searchArtistIdPromiseState.data;
			console.log("currentArtistId:", this.currentArtistId);

			await resolveWikiPromise(
				searchBirthPlaceId(this.currentArtistId),
				this.searchBirthPlaceIdPromiseState
			);
			console.log(
				"second fetch done!",
				this.searchBirthPlaceIdPromiseState.data
			);
			this.currentBirthPlaceId = this.searchBirthPlaceIdPromiseState.data;

			await resolveWikiPromise(
				searchBirthPlaceName(this.currentBirthPlaceId),
				this.searchBirthPlaceNamePromiseState
			);
			console.log(
				"third fetch done!",
				this.searchBirthPlaceNamePromiseState.data
			);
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
		firstSong: false,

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
	},

	firebase: {
		signUpWithEmailAndPassword(email, password) {
			signUpWithEmail(email, password);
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
			googleAuthentication();
		},
	},
});
