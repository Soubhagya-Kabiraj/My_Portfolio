import React from 'react';
import "../styles/SpotifyPlaylist.css";

export function SpotifyPlaylist() {
  // Replace this with your Spotify playlist embed URL
  const playlistUrl =
  'https://open.spotify.com/embed/playlist/2tULRFZpnwjRnXxaHn4Iiq?utm_source=generator&theme=0';
  return (
    <div className="spotify-section">
      <span className="spotify-kicker">
        <i className="fa-brands fa-spotify"></i>
        Currently Listening
      </span>

      <div className="spotify-player">
        <iframe
          title="My Coding Playlist on Spotify"
          src={playlistUrl}
          width="100%"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}