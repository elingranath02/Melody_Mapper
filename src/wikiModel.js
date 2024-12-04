import { searchArtistId, searchBirthPlaceId, searchBirthPlaceName, searchLongAndLat } from "./wikiSource";
import { resolveWikiPromise } from "./resolveWikiPromise";

const wikiModel = {
    artists: {},
    searchParams: {},
    spotifyIds: {},
    placesNames: [],
    placesCoordinates: [],
    currentArtistName: null,
    currentArtistSpotifyId: null,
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

};

export {wikiModel};

