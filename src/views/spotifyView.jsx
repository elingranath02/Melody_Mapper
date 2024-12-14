
import React, { useState, useEffect } from 'react';
import playImage from "../img/play.png"

export function SpotifyView({ model, onNewSong, play, paused}) {
    const [isPlaying, setIsPlaying] = useState(model.spotifyApi.isPlaying);
    const [firstSong, setFirstSong] = useState(model.spotifyApi.firstSong)
    


    useEffect(() => {
        console.log("useEffect triggered");

        setIsPlaying(model.spotifyApi.isPlaying);
        setFirstSong(model.spotifyApi.firstSong)

    }, [model.spotifyApi.isPlaying, model.spotifyApi.firstSong]);

	console.log("FIRST SONG: ", firstSong, model.spotifyApi.firstSong);

    return (
        <div>

        {firstSong &&(
<<<<<<< Updated upstream
            <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl"><img
			src="https://upload.wikimedia.org/wikipedia/commons/a/af/Faenza-media-playback-start-symbolic.svg"
		/>
=======
            
            <button onClick={getNewSongACB} className="px-3 py-1 border rounded-3xl text-4xl">
            <img src={playImage}
            alt="Play" className='max-w-10 max-b-10' />
>>>>>>> Stashed changes
            </button>
        )}

        {isPlaying &&(
<<<<<<< Updated upstream
            <button onClick={pauseACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" ><img
			src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Faenza-media-playback-pause-symbolic.svg"
		/></button>
=======
            <button onClick={pauseACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" >
                <img src={playImage} />
            </button>
>>>>>>> Stashed changes
        )}

        {!firstSong && !isPlaying &&(
            <button onClick={playACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" ><img
			src="https://upload.wikimedia.org/wikipedia/commons/a/af/Faenza-media-playback-start-symbolic.svg"
		/>
            </button>
        )}

        {!firstSong && (
            <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
            New song
            </button>
        )}
    </div>
    );

    function getNewSongACB() {
        setIsPlaying(true)
        console.log("Is it playing: ", isPlaying)
        model.spotifyApi.firstSong = false;
        model.spotifyApi.isPlaying = true;

        return onNewSong();
    }

    function playACB(){
        setIsPlaying(true)
        return play()
    }

    function pauseACB(){
        setIsPlaying(false)
        return paused()
    }
}