import { endpoint, getIdWikiParams, getIdFormat, getBirthWikiParams, getBirthIdFormat, getBirthPlaceFormat } from "./wikiApiConfig"

export function searchArtistId(searchParam){
    return fetch(endpoint + getIdWikiParams + new URLSearchParams(searchParam) + getIdFormat).then(gotResponseACB).then(artistResultACB);
}

function gotResponseACB(response) {
    console.log(response);
    return response.json();
}

function artistResultACB(param) {
    console.log(param);
    const filteredResult = filterSinger(param.results);
    if (filteredResult.length > 0){
        console.log("id found:", filteredResult[0].id);
        return filteredResult[0].id;
    } else {
        console.log("id not found");
        return null;
    }
}

function filterSinger(searchResult){
    return searchResult.filter(isSingerCB);
}

function isSingerCB(result){
    const description = result.description ? result.description.toLowerCase() : "";
    console.log(description);
    return filterKeywords(description);
}

function filterKeywords(description){
    const keywords = ["singer", "musician", "songwriter"];
    return keywords.some(function (keyword){
        return description.includes(keyword);
    });
}

export function searchBirthPlaceId(searchParam){
    return fetch(endpoint + getBirthWikiParams + new URLSearchParams(searchParam) + getBirthIdFormat).then(gotBirthIdResponseACB).then(birthIdResultACB);
}

function gotBirthIdResponseACB(response) {
    console.log(response);
    return response.json();
}

function birthIdResultACB(param) {
    console.log(param);
    if(param.P19){
        return param.P19[0].mainsnak.datavalue.value.id;
    } else {
        return null;
    }
}

export function searchBirthPlaceName(searchParam){
    return fetch(endpoint + getBirthWikiParams + new URLSearchParams(searchParam) + getBirthPlaceFormat).then(gotBirthPlaceNameResponseACB).then(birthPlaceNameResultACB);
}

function gotBirthPlaceNameResponseACB(response) {
    console.log(response);
    return response.json();
}

function birthPlaceNameResultACB(param) {
    console.log(param);
    return {id: param.entities.id, name: param.entities.en.value};
}

export function searchLongAndLat(searchParam){
    return fetch(endpoint + getBirthWikiParams + new URLSearchParams(searchParam) + getBirthIdFormat).then(gotLongAndLatResponseACB).then(longAndLatResultACB);
}

function gotLongAndLatResponseACB(response) {
    console.log(response);
    return response.json();
}

function longAndLatResultACB(param) {
    console.log(param);
    if(param.P625){
        return {long: param.P625[0].mainsnak.datavalue.value.longitude, lat: param.P625[0].mainsnak.datavalue.value.latitude};
    } else {
        return null;
    }
    
}
    