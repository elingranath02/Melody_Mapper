export const endpoint = 'https://www.wikidata.org/w/api.php';
export const getIdWikiParams = '?action=wbsearchentities&search=';
export const getIdFormat = '&language=en&format=json';
export const getBirthWikiParams = '?action=wbgetentities&ids='
export const getBirthIdFormat = '&props=claims&format=json&origin=*'; //find P19, or P27
export const getBirthPlaceFormat = '&props=labels|descriptions|claims&format=json';