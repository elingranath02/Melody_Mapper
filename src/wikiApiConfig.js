export const endpoint = 'https://www.wikidata.org/w/api.php';
export const getIdWikiParams = '?action=wbsearchentities&search=';
export const getIdFormat = '&language=en&format=json&origin=*';
export const getBirthWikiParams = '?action=wbgetentities&ids='
export const getBirthIdFormat = '&props=claims&format=json&origin=*'; //find P19, or P625
export const getBirthPlaceFormat = '&props=labels&languages=en&format=json&origin=*';