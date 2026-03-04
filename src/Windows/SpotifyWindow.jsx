import React from "react";
import MacWindow from "./MacWindow";

const SpotifyWindow = ({ windowName, setWindowsState }) => {
  return (
    <MacWindow
     
      windowName={windowName}
      setWindowsState={setWindowsState}
    >
      <div className=" w-full h-full">
        <iframe
          data-testid="embed-iframe"
         className="rounded-xl"
          src="https://open.spotify.com/embed/playlist/37i9dQZF1DX6XE7HRLM75P?utm_source=generator&theme=0"
          width="100%"
          height="352"
          frameBorder="0"
          allowfullscreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
         
        ></iframe>
      </div>
    </MacWindow>
  );
};

export default SpotifyWindow;
