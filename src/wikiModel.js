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
    currentLongAndLat: { lat:null, lng:null },
    currentPlayerLongAndLat: {},
    searchArtistIdPromiseState: {},
    searchBirthPlaceIdPromiseState: {},
    searchBirthPlaceNamePromiseState: {},
    searchLongAndLatPromiseState: {},
    currentDistance: null,
    currentScore: null,
    totalScore: null,
    startPosition: {},
    zoomLevel: null,
    currentGameMode: null,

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

});


