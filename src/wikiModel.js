import { searchArtistId, searchBirthPlaceId, searchBirthPlaceName, searchLongAndLat } from "./wikiSource";
import { resolveWikiPromise } from "./resolveWikiPromise";

const wikiModel = {
    artists: ["Zara Larsson", "Prince", "Nina Rossell"],
    placesNames: [],
    placesCoordinates: [],
    currentArtistName: null,
    currentArtistId: null,
    currentBirthPlaceId: null,
    currentBirthPlaceName: null,
    currentBirthPlaceNameId: null,
    currentLongAndLat: null,
    currentSearchParam: {},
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

    doSearch(artistName){
        this.currentArtistName = artistName;
        resolveWikiPromise(searchArtistId(artistName),this.searchArtistIdPromiseState);

        if (this.searchArtistIdPromiseState.data){
            this.currentArtistId = this.searchArtistIdPromiseState.data;

            resolveWikiPromise(searchBirthPlaceId(this.currentArtistId), this.searchBirthPlaceIdPromiseState);

            if(this.searchBirthPlaceIdPromiseState.data){
                this.currentBirthPlaceId = this.searchBirthPlaceIdPromiseState.data;

                resolveWikiPromise(searchBirthPlaceName(this.currentBirthPlaceId), this.searchBirthPlaceNamePromiseState);

                if(this.searchBirthPlaceNamePromiseState.data){
                    this.currentBirthPlaceNameId = this.searchBirthPlaceNamePromiseState.data.id;
                    this.currentBirthPlaceName = this.searchBirthPlaceNamePromiseState.data.name;
                    addToPlacesNames(this.currentBirthPlaceName);

                    resolveWikiPromise(searchLongAndLat(this.currentBirthPlaceNameId), this.searchLongAndLatPromiseState);

                    if(this.searchLongAndLatPromiseState.data){
                        this.currentLongAndLat = this.searchLongAndLatPromiseState.data;
                        addToPlacesCoordinates(this.currentLongAndLat);
                    }
                }
            }
        }
    },

};

export {wikiModel};

