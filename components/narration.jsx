"use client";

import { useEffect, useId, useRef, useState } from "react";
import { narrator, useNarrator } from "@/lib/narrator";
import { sentences } from "@/lib/utils";
import { PauseIcon, PlayIcon } from "./icons";

const RATES = [0.85, 1, 1.15, 1.3];

/** Splits text into sentence spans (`.s`) so narration can highlight them. */
export function Sentences({ text }) {
  const parts = sentences(text);
  return parts.map((s, i) => (
    <span key={i}>
      <span className="s">{s}</span>
      {i < parts.length - 1 ? " " : null}
    </span>
  ));
}

/** Listen / pause / speed / stop controls reading the `.s` spans inside #targetId. */
export function NarratorControls({ targetId, label = "Listen" }) {
  const owner = useId();
  const n = useNarrator();
  const [ok, setOk] = useState(true);

  useEffect(() => {
    setOk(narrator.supported());
    if (narrator.supported()) speechSynthesis.getVoices();
    return () => {
      // Stop narration when its controls leave the page.
      if (narrator.supported()) narrator.stop();
    };
  }, []);

  if (!ok) return <span className="no-tts">Audio narration isn't supported in this browser.</span>;

  const mine = n.owner === owner;
  const playing = mine && n.playing;
  const text = playing ? "Pause" : mine && n.index > 0 ? "Resume" : label;

  return (
    <div className={`narrator${playing ? " on" : ""}`}>
      <button className={`narr-btn${playing ? " playing" : ""}`} type="button" onClick={() => narrator.toggle(owner, targetId)}>
        <span className="ico">{playing ? <PauseIcon /> : <PlayIcon />}</span>
        <span className="lbl">{text}</span>
      </button>
      <span className="wave" aria-hidden="true"><i /><i /><i /><i /></span>
      <select
        className="narr-rate"
        aria-label="Narration speed"
        value={n.rate}
        onChange={(e) => narrator.setRate(+e.target.value)}
      >
        {RATES.map((r) => (
          <option key={r} value={r}>{r}×</option>
        ))}
      </select>
      <button className="narr-stop" type="button" onClick={() => mine && narrator.stop()}>
        Stop
      </button>
    </div>
  );
}

/**
 * Writes `text` into the element like ink on a manuscript, sentence by sentence.
 * The finished text stays as `.s` spans for narration. Clicking the manuscript finishes it.
 */
export function StoryManuscript({ text, title = "The story" }) {
  const ref = useRef(null);
  const typerRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const parts = sentences(text);
    el.innerHTML = "";
    const spans = parts.map((_, k) => {
      const s = document.createElement("span");
      s.className = "s";
      el.appendChild(s);
      if (k < parts.length - 1) el.appendChild(document.createTextNode(" "));
      return s;
    });
    const caret = document.createElement("span");
    caret.className = "caret";
    el.appendChild(caret);

    let i = 0, j = 0, timer, done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      spans.forEach((s, k) => (s.textContent = parts[k]));
      caret.remove();
    };
    const step = () => {
      if (done) return;
      if (i >= parts.length) return finish();
      j += 3;
      spans[i].textContent = parts[i].slice(0, j);
      spans[i].after(caret);
      if (j >= parts[i].length) {
        i++;
        j = 0;
        timer = setTimeout(step, 160);
      } else timer = setTimeout(step, 16);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
    else timer = setTimeout(step, 350);

    const t = { el, finish };
    typerRef.current = t;
    narrator.setTyper(t);
    return () => {
      finish();
      narrator.setTyper(null);
    };
  }, [text]);

  return (
    <article
      className="manuscript"
      onClick={(e) => {
        if (!e.target.closest("button, select")) typerRef.current?.finish();
      }}
    >
      <div className="ms-title">
        <h2>{title}</h2>
        <NarratorControls targetId="story" label="Listen" />
      </div>
      {/* Server-rendered with the full text (for search engines), then rewritten by the
          typewriter effect above. Keyed on the text so a new story remounts it. */}
      <div key={text} className="ms-text" id="story" aria-live="off" ref={ref} suppressHydrationWarning>
        {text}
      </div>
    </article>
  );
}
