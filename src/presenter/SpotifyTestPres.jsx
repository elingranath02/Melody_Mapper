function SpotifyTestPres() {

    const CLIENT_ID = '61130afdbb17477ab3b2647cec75e48f';
    const REDIRECT_URI = 'http://localhost:8080/'
    const AUTH_ENDPOINT = 'https://accounts.spotify.com/authorize?'
    const RESPONSE_TYPE = 'access_token'




    return (
    <div>
        <h1>Spotify</h1>
        <a href= {`${AUTH_ENDPOINT}&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type = ${RESPONSE_TYPE}`}>
            Login to play</a>
    </div>
    )

}
    
export default SpotifyTestPres;
    
