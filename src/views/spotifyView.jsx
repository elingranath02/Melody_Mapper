import React, { useState, useEffect } from "react";

export function SpotifyView({ model, onNewSong, onHandleTogglePlay }) {
	const [isPlaying, setIsPlaying] = useState(model.spotifyApi.isPlaying);

	useEffect(() => {
		console.log("useEffect triggered");

		setIsPlaying(model.spotifyApi.isPlaying);
	}, [model.spotifyApi.isPlaying]);

	return (
		<div>
			<button
				onClick={getNewSongACB}
				className="px-3 py-1 border border-black rounded-3xl text-4xl"
			>
				New song
			</button>
			<button
				onClick={handleTogglePlayACB}
				className="px-3 py-1 border border-black rounded-3xl text-4xl"
			>
				{isPlaying ? "Pause" : "Play"}
			</button>
		</div>
	);

	function getNewSongACB() {
		setIsPlaying(true);
		return onNewSong();
	}

	function handleTogglePlayACB() {
		onHandleTogglePlay();
		setIsPlaying(onHandleTogglePlay());
	}
}
