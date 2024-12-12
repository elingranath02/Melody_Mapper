import { searchArtistId, searchBirthPlaceId, searchBirthPlaceName, searchLongAndLat } from "./wikiSource";
import { resolveWikiPromise } from "./resolveWikiPromise";
import { observable } from "mobx";
//import { artistsList } from "./artists";

export const wikiModel = observable({
    artists: {},
    searchParams: {},
    placesNames: [],
    placesCoordinates: [],
    currentArtistName: null,
    currentArtistId: null,
    currentBirthPlaceId: null,
    currentBirthPlaceName: null,
    currentBirthPlaceNameId: null,
    currentLongAndLat: {lat:null, lng:null},
    currentPlayerLongAndLat: {lat:null, lng:null},
    searchArtistIdPromiseState: {},
    searchBirthPlaceIdPromiseState: {},
    searchBirthPlaceNamePromiseState: {},
    searchLongAndLatPromiseState: {},
    currentDistance: null,
    currentScore: null,
    totalScore: null,

    addToPlacesNames(name){
        this.placesNames = [...this.placesNames, name];
    },

    addToPlacesCoordinates(longAndLat){
        this.placesCoordinates = [...this.placesCoordinates, longAndLat];
    },

    updateTotalScore(score){
        this.totalScore = this.totalScore + score;
    },

    async doSearch() {
        await resolveWikiPromise(searchArtistId(this.currentArtistName), this.searchArtistIdPromiseState);
        console.log("first fetch done!", this.searchArtistIdPromiseState.data);
        this.currentArtistId = this.searchArtistIdPromiseState.data;
        console.log("currentArtistId:", this.currentArtistId);
    
        await resolveWikiPromise(searchBirthPlaceId(this.currentArtistId), this.searchBirthPlaceIdPromiseState);
        console.log("second fetch done!", this.searchBirthPlaceIdPromiseState.data);
        this.currentBirthPlaceId = this.searchBirthPlaceIdPromiseState.data;
    
        await resolveWikiPromise(searchBirthPlaceName(this.currentBirthPlaceId), this.searchBirthPlaceNamePromiseState);
        console.log("third fetch done!", this.searchBirthPlaceNamePromiseState.data);
        this.currentBirthPlaceNameId = this.searchBirthPlaceNamePromiseState.data.id;
        this.currentBirthPlaceName = this.searchBirthPlaceNamePromiseState.data.name;
        this.addToPlacesNames(this.currentBirthPlaceName);
        console.log("added:", this.currentBirthPlaceName, "to places names");
    
        await resolveWikiPromise(searchLongAndLat(this.currentBirthPlaceNameId), this.searchLongAndLatPromiseState);
        console.log("fourth fetch done!", this.searchLongAndLatPromiseState.data);
        this.currentLongAndLat.lat = this.searchLongAndLatPromiseState.data.lat;
        this.currentLongAndLat.lng = this.searchLongAndLatPromiseState.data.long;
        console.log("current Long and Lat:", this.currentLongAndLat.lng, this.currentLongAndLat.lat);
        this.addToPlacesCoordinates(this.currentLongAndLat);
    },

    /*

    shuffleArtistsAndIds(spotifyModel){
		console.log("starting to shuffle");

		const indexes = new Set();
		while (indexes.size < 5){
			const randomIndex = Math.floor(Math.random() * artistsList.length);
			indexes.add(randomIndex);
			console.log(randomIndex);
		}
		console.log(indexes);
		const arrayIndexes = Array.from(indexes);
		console.log("array:", arrayIndexes);

		const artists = arrayIndexes.map(this.onlyNamesCB);

		console.log("artists:", artists);

		this.artists = arrayIndexes.map(this.onlyNamesCB);
		this.searchParams = this.artists;
		spotifyModel.spotifyIds = Array.from(indexes).map(this.onlyIdsCB);

		this.currentArtistName = this.artists[0];
		console.log("added:", this.currentArtistName, "as current artist");
		spotifyModel.currentSpotifyId = spotifyModel.spotifyIds[0];
		console.log("added:", spotifyModel.currentSpotifyId, "as spotify id");

		this.searchParams.shift();
		spotifyModel.spotifyIds.shift();

		console.log("removed currentArtist:", this.searchParams);
		console.log("removed currentSpotifyId:", spotifyModel.spotifyIds);
	},

	onlyNamesCB(index){
		return artistsList[index].name;

	},

	onlyIdsCB(index){
		return artistsList[index].spotifyId;
	},

    nextArtistAndId(spotifyModel){
        this.currentArtistName = this.searchParams[0];
        spotifyModel.currentSpotifyId = spotifyModel.spotifyIds[0];
        console.log("new current artist and spotifyId");
        this.searchParams.shift();
        spotifyModel.spotifyIds.shift();
        console.log("removed that artist and id from searchparams");
    },*/

});


