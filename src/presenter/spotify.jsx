import React, { useEffect, useState } from "react";
import SpotifyWebApi from "spotify-web-api-js"
import SpotifyPlayer from "react-spotify-web-playback"



const spotifyApi = new SpotifyWebApi();

    const CLIENT_ID = '61130afdbb17477ab3b2647cec75e48f';
    const REDIRECT_URI = 'http://localhost:8080/spotify';
    const AUTH_ENDPOINT = 'https://accounts.spotify.com/authorize';
    const RESPONSE_TYPE = 'token';
    const SCOPE = 'user-read-playback-state user-modify-playback-state app-remote-control streaming';
  

  function SpotifyTestPres() {

   const getTokenFromUrl = ( ) => {
        return window.location.hash
            .substring(1)
            .split("&")
            .reduce((initial,item) => {
            let parts = item.split("=")
            initial[parts[0]] = decodeURIComponent(parts[1])
            return initial;
        }, {});
    }; 

        const [spotifyToken, setSpotifyToken] = useState("");
        const [nowPlaying,setNowPlaying] = useState({});
        const [loggedIn, setLoggedIn] = useState(false)
        const [artistTopTracks, setArtistTopTracks] = useState({});
        const [trackUri, setTrackUri] = useState("");

    
        useEffect(() =>  {
            console.log("This is what we derived from the url: ", getTokenFromUrl())
            const spotifyToken = getTokenFromUrl().access_token;
            window.location.hash= "";
            console.log("This is the spotify token", spotifyToken)
    
            if (spotifyToken){
                setSpotifyToken(spotifyToken);
                spotifyApi.setAccessToken(spotifyToken)
                spotifyApi.getMe().then((user) => {
                    console.log(user)
                })
                setLoggedIn(true)
            }
        });
    
        const getNowPlaying = () => {
            spotifyApi.getMyCurrentPlaybackState().then((response) => {
                console.log(response);
                setNowPlaying({
                    name: response.item.name,
                    albumArt: response.item.album.images[1].url,
                })
            })
        }

 
        const getTopTracks = () => {
            spotifyApi.getArtistTopTracks('25u4wHJWxCA9vO0CzxAbK7', 'SE').then((response) => {
                console.log(response);
                setArtistTopTracks(response.tracks)  

                const topTracksJson = JSON.stringify(response.tracks.id);
                localStorage.setItem('topTracks', topTracksJson);
        
                return response.tracks;
            })
        
        }
     
        const playSong = () => {
            
                            spotifyApi.setShuffle(true).then(() => {
                                spotifyApi.play({
                                    context_uri: 'spotify:artist:25u4wHJWxCA9vO0CzxAbK7'
                                }).then((response) => {
                                    console.log(response);
                                }).catch((error) => {
                                    console.error("Error playing song:", error);
                                });
                            }).catch((error) => {
                                console.error("Error setting shuffle:", error);
                            });
        }   

        const Player = ({ spotifyToken, trackUri }) => (
            <SpotifyPlayer
                token={spotifyToken}
                showSaveIcon
                uris={'7LMtp4HBhWLQ2P2POPn6li' ? ['7LMtp4HBhWLQ2P2POPn6li'] : []}
            />
        );

          

	    return (
            <div>
                <h1>Spotify</h1>
                {!loggedIn && (
                    <a href={`${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${(REDIRECT_URI)}&response_type=${RESPONSE_TYPE}&scope=${(SCOPE)}`}>
                        Login to Spotify
                    </a>
                )}
                
                {loggedIn && (
            <div>
                <button onClick={getTopTracks}>Get top tracks</button>
                {artistTopTracks.length > 0 && (
                    <div>
                        {artistTopTracks.map((track, index) => (
                            <div key={index}>
                                <p>Name: {track.name}</p>
                                <img src={track.album.images[1].url}></img>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )}
                {loggedIn && (
                    <div>
                        <button onClick={getNowPlaying}>Check Now Playing</button>
                        {nowPlaying && (
                            <div>
                                <h2>Now Playing: {nowPlaying.name}</h2>
                                <img src={nowPlaying.albumArt} alt="Album Art" />
                            </div>
                        )}
                    </div>
                )}
                <button onClick={() => setTrackUri('spotify:track:7LMtp4HBhWLQ2P2POPn6li')}>Play Specific Track</button>
        
        {loggedIn && <Player spotifyToken={spotifyToken} trackUri={'25u4wHJWxCA9vO0CzxAbK7'} />}

               
            </div>
        );
    }



    
export default SpotifyTestPres;


export function searchSpotifyTracks(searchParams) {
    return fetch('https://api.spotify.com/v1/me', {
    headers: {
        Authorization: 'Bearer' + accessToken
    } 
    }).then(response => response.json());
    
}


