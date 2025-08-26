import React, { useState } from "react";

const SongCard = ({ song }) => {
  const [showImage, setShowImage] = useState(false);

  return (
    <div className="song-card">
      <div className="song-title-box">{song.title}</div>
      <div className="song-artist-box">{song.artist}</div>
      <div className="song-link-box">
        <a href={song.youtube} target="_blank" rel="noopener noreferrer">
          🎵 Listen on YouTube
        </a>
      </div>

      {/* Button to show image */}
      <button
        className="show-image-btn"
        onClick={() => setShowImage(!showImage)}
      >
        {showImage ? "Hide Singer" : "Show Singer"}
      </button>

      {/* Expandable Singer Image */}
      {showImage && (
        <div className="singer-image">
          <img src={song.image} alt={song.artist} />
        </div>
      )}
    </div>
  );
};

export default SongCard;
