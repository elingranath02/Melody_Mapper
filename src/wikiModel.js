import { searchArtistId, searchBirthPlaceId, searchBirthPlaceName, searchLongAndLat } from "./wikiSource";
import { resolveWikiPromise } from "./resolveWikiPromise";
import { artistsList } from "./artists";

const wikiModel = {
    artists: {},
    searchParams: {},
    spotifyIds: {},
    placesNames: [],
    placesCoordinates: [],
    currentArtistName: null,
    currentSpotifyId: null,
    currentArtistId: null,
    currentBirthPlaceId: null,
    currentBirthPlaceName: null,
    currentBirthPlaceNameId: null,
    currentLongAndLat: null,
    searchArtistIdPromiseState: {},
    searchBirthPlaceIdPromiseState: {},
    searchBirthPlaceNamePromiseState: {},
    searchLongAndLatPromiseState: {},

    addToPlacesNames(name){
        this.placesNames = [...this.placesNames, name];
    },

    addToPlacesCoordinates(longAndLat){
        this.placesCoordinates = [...this.placesCoordinates, longAndLat];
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
        this.currentLongAndLat = this.searchLongAndLatPromiseState.data;
        console.log("current Long and Lat:", this.currentLongAndLat.long, this.currentLongAndLat.lat);
        this.addToPlacesCoordinates(this.currentLongAndLat);
    },

    shuffleArtistsAndIds(){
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
		this.spotifyIds = Array.from(indexes).map(this.onlyIdsCB);

		this.currentArtistName = this.artists[0];
		console.log("added:", this.currentArtistName, "as current artist");
		this.currentSpotifyId = this.spotifyIds[0];
		console.log("added:", this.currentSpotifyId, "as spotify id");

		this.searchParams.shift();
		this.spotifyIds.shift();

		console.log("removed currentArtist:", this.searchParams);
		console.log("removed currentSpotifyId:", this.spotifyIds);
	},

	onlyNamesCB(index){
		return artistsList[index].name;

	},

	onlyIdsCB(index){
		return artistsList[index].spotifyId;
	},

    nextArtistAndId(){
        this.currentArtistName = this.searchParams[0];
        this.currentSpotifyId = this.spotifyIds[0];
        console.log("new current artist and spotifyId");
        this.searchParams.shift();
        this.spotifyIds.shift();
        console.log("removed that artist and id from searchparams");
    },

};

export {wikiModel};

