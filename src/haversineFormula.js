export function calculateDistanceWithHaversine(longLatPlayer, longLatReal) {
  const longPlayer = Number(longLatPlayer.lng);
  const latPlayer = Number(longLatPlayer.lat);
  const longReal = Number(longLatReal.lng);
  const latReal = Number(longLatReal.lat);

  console.log(longPlayer, latPlayer, longReal, latReal);

  const earthRadiusInKm = 6371;

  const distanceLong = ((longPlayer - longReal) * Math.PI) / 180;
  const distanceLat = ((latPlayer - latReal) * Math.PI) / 180;

  const alpha =
    Math.sin(distanceLat / 2) * Math.sin(distanceLat / 2) +
    Math.cos((latReal * Math.PI) / 180) *
      Math.cos((latPlayer * Math.PI) / 180) *
      Math.sin(distanceLong / 2) *
      Math.sin(distanceLong / 2);

  const c = 2 * Math.atan2(Math.sqrt(alpha), Math.sqrt(1 - alpha));
  const dist = earthRadiusInKm * c;
  return dist.toFixed(3); //Km
}
