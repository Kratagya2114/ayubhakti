"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

/** Silent looping film behind the home page text. The poster stays up if the browser blocks autoplay. */
export default function HeroVideo() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => setPlaying(!ref.current.paused), []); // it may have started before React was listening

  return (
    <>
      <video
        ref={ref}
        className="hero-video"
        poster="/hero.webp"
        muted
        autoPlay
        loop
        playsInline
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {/* visitors who ask for reduced motion match no source, so they keep the still poster */}
        <source src="/hero.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
      </video>
      <button
        type="button"
        className="icon-btn hero-pause"
        aria-label={playing ? "Pause background video" : "Play background video"}
        onClick={() => (playing ? ref.current.pause() : ref.current.play().catch(() => {}))}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </>
  );
}
