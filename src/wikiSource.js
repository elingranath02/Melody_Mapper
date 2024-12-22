import { endpoint, getIdWikiParams, getIdFormat, getBirthWikiParams, getBirthIdFormat, getBirthPlaceFormat } from "./wikiApiConfig"

export function searchArtistId(searchParam){
    return fetch(endpoint + getIdWikiParams + encodeURIComponent(searchParam) + getIdFormat).then(gotResponseACB).then(artistResultACB);
}

function gotResponseACB(response) {
    console.log("response 1:", response);
    return response.json();
}

function artistResultACB(param) {
    const searchResults = param.search;
    const filteredResult = filterSinger(searchResults);
    if (filteredResult.length > 0){
        return filteredResult[0].id;
    } else {
        return null;
    }
}

function filterSinger(searchResult){
    return searchResult.filter(isSingerCB);
}

function isSingerCB(result){
    const description = result.description ? result.description.toLowerCase() : "";
    return filterKeywords(description);
}

function filterKeywords(description){
    const keywords = ["singer", "musician", "songwriter", "rapper", "songwriter", "DJ"];
    return keywords.some(function (keyword){
        return description.includes(keyword);
    });
}

export function searchBirthPlaceId(searchParam){
    return fetch(endpoint + getBirthWikiParams + searchParam + getBirthIdFormat).then(gotBirthIdResponseACB).then((param) => birthIdResultACB(param, searchParam));
}

function gotBirthIdResponseACB(response) {
    console.log("response 2:",response);
    return response.json();
}

function birthIdResultACB(param, searchParam) {
    const searchResults = param.entities[searchParam];
    if(searchResults.claims.P19){
        return searchResults.claims.P19[0].mainsnak.datavalue.value.id;
    } else if (searchResults.claims.P27){
        return searchResults.claims.P27[0].mainsnak.datavalue.value.id;
    } else return null;
}

export function searchBirthPlaceName(searchParam){
    return fetch(endpoint + getBirthWikiParams + searchParam + getBirthPlaceFormat).then(gotBirthPlaceNameResponseACB).then((param) => birthPlaceNameResultACB(param, searchParam));
}

function gotBirthPlaceNameResponseACB(response) {
    console.log("response 3",response);
    return response.json();
}

function birthPlaceNameResultACB(param, searchParam) {
    const searchResults = param.entities[searchParam];
    return {id: searchResults.id, name: searchResults.labels.en.value};
}

export function searchLongAndLat(searchParam){
    return fetch(endpoint + getBirthWikiParams + searchParam + getBirthIdFormat).then(gotLongAndLatResponseACB).then((param) => (longAndLatResultACB(param, searchParam)));
}

function gotLongAndLatResponseACB(response) {
    console.log("response 4:",response);
    return response.json();
}

function longAndLatResultACB(param, searchParam) {
    const searchResults = param.entities[searchParam];
    if(searchResults.claims.P625){
        return {long: searchResults.claims.P625[0].mainsnak.datavalue.value.longitude, lat: searchResults.claims.P625[0].mainsnak.datavalue.value.latitude};
    } else {
        return null;
    }
    
}
    