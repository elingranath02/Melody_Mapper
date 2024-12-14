import { endpoint, getIdWikiParams, getIdFormat, getBirthWikiParams, getBirthIdFormat, getBirthPlaceFormat } from "./wikiApiConfig"

export function searchArtistId(searchParam){
    return fetch(endpoint + getIdWikiParams + encodeURIComponent(searchParam) + getIdFormat).then(gotResponseACB).then(artistResultACB);
}

function gotResponseACB(response) {
    console.log("response 1:", response);
    return response.json();
}

function artistResultACB(param) {
    console.log("params 1:",param);
    const searchResults = param.search;
    console.log("searchResult 1:", searchResults);
    const filteredResult = filterSinger(searchResults);
    if (filteredResult.length > 0){
        console.log("id found 1:", filteredResult[0].id);
        return filteredResult[0].id;
    } else {
        console.log("id not found 1");
        return null;
    }
}

function filterSinger(searchResult){
    console.log("in filter function");
    return searchResult.filter(isSingerCB);
}

function isSingerCB(result){
    console.log("check if singer");
    const description = result.description ? result.description.toLowerCase() : "";
    console.log(description);
    return filterKeywords(description);
}

function filterKeywords(description){
    const keywords = ["singer", "musician", "songwriter", "rapper", "songwriter"];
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
    console.log("params 2:",param);
    const searchResults = param.entities[searchParam];
    console.log("searchResult 2:", searchResults);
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
    console.log("params 3:",param);
    const searchResults = param.entities[searchParam];
    console.log("searchResult 3:", searchResults);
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
    console.log("params 4:",param);
    const searchResults = param.entities[searchParam];
    console.log("searchResult 4:", searchResults);
    if(searchResults.claims.P625){
        return {long: searchResults.claims.P625[0].mainsnak.datavalue.value.longitude, lat: searchResults.claims.P625[0].mainsnak.datavalue.value.latitude};
    } else {
        return null;
    }
    
}
    