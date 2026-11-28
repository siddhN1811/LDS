
import React from "react";
import "./ourPlaylist.css";
import { Spotify } from 'react-spotify-embed';

const OurPlaylist = () => {
    return (
        <div className="playlist-parent-container">
            <Spotify className="spotify-playlist-embed" link="https://open.spotify.com/playlist/3S10EVAoyvUEZZV7r318S8?si=9c33f993e84d491f" />
            <Spotify className="spotify-playlist-embed" link="https://open.spotify.com/playlist/4L2lk7f8VKphC9P977y6sT?si=c1472df4d0ab416c" />

        </div>
    );
};
export default OurPlaylist;
