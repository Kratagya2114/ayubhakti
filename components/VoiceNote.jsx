"use client";

import { useRef, useState } from "react";
import { narrator } from "@/lib/narrator";
import { PauseIcon, PlayIcon } from "./icons";

const LANGS = [["hi", "हिंदी"], ["en", "English"]];
const RATES = [0.85, 1, 1.15, 1.3];

/** Recorded voice note about a product. `id` names the files in public/voice, `text` is VOICE[id] from lib/voice.js. */
export default function VoiceNote({ id, text }) {
  const audio = useRef(null);
  const [lang, setLang] = useState("hi");
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [failed, setFailed] = useState(false);

  const pick = (l) => {
    if (l === lang) return;
    audio.current.pause();
    setPlaying(false);
    setFailed(false);
    setLang(l);
  };
  const toggle = () => {
    if (playing) return audio.current.pause();
    setFailed(false);
    narrator.stop(); // never talk over a herb story
    audio.current.play().catch(() => {}); // load failures are reported by onError
  };

  return (
    <section className="voice-note" aria-label="Product voice note">
      <audio
        ref={audio}
        src={`/voice/${id}-${lang}.mp3`}
        preload="none"
        onPlay={(e) => {
          e.currentTarget.playbackRate = rate; // changing language resets the speed
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />
      <div className={`narrator${playing ? " on" : ""}`}>
        <button className={`narr-btn${playing ? " playing" : ""}`} type="button" onClick={toggle}>
          <span className="ico">{playing ? <PauseIcon /> : <PlayIcon />}</span>
          <span className="lbl">{playing ? (lang === "hi" ? "रोकें" : "Pause") : lang === "hi" ? "सुनें" : "Listen"}</span>
        </button>
        <span className="wave" aria-hidden="true"><i /><i /><i /><i /></span>
        {LANGS.map(([l, label]) => (
          <button key={l} type="button" lang={l} className={`chip${lang === l ? " on" : ""}`} aria-pressed={lang === l} onClick={() => pick(l)}>
            {label}
          </button>
        ))}
        <select
          className="narr-rate"
          aria-label="Voice note speed"
          value={rate}
          onChange={(e) => {
            setRate(+e.target.value);
            audio.current.playbackRate = +e.target.value;
          }}
        >
          {RATES.map((r) => <option key={r} value={r}>{r}×</option>)}
        </select>
      </div>
      {failed && <p className="no-tts" role="alert">The voice note could not be played. You can read it below.</p>}
      <details>
        <summary>{lang === "hi" ? "लिखा हुआ पढ़ें" : "Read the words"}</summary>
        <p lang={lang}>{text[lang].join(" ")}</p>
      </details>
    </section>
  );
}
