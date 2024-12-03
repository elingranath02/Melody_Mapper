import { endpoint, getIdWikiParams, getIdFormat, getBirthWikiParams, getBirthIdFormat, getBirthPlaceFormat } from "./wikiApiConfig"

export function searchArtistsByCountry(searchParam){
    return fetch(endpoint + getIdWikiParams + new URLSearchParams(searchParam) + getIdFormat)
}