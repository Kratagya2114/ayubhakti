/*
 * Text-to-speech narration shared by every "Listen" control on a page.
 * Only one narration plays at a time; components subscribe with useNarrator().
 * Sentences to read are the `.s` spans inside the target element.
 */
import { useSyncExternalStore } from "react";

const INITIAL = { owner: null, playing: false, index: 0, rate: 1 };
let state = INITIAL;
let els = [];
let token = 0;
let typer = null; // the active typewriter, finished before narrating its text
const listeners = new Set();

const supported = () => typeof window !== "undefined" && "speechSynthesis" in window;
const set = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
};

function voice() {
  const vs = speechSynthesis.getVoices();
  return (
    vs.find((v) => /en[-_]IN/i.test(v.lang)) ||
    vs.find((v) => /en[-_]GB/i.test(v.lang)) ||
    vs.find((v) => /^en/i.test(v.lang)) ||
    null
  );
}

function speak() {
  const tok = ++token;
  els.forEach((e) => e.classList.remove("speaking"));
  if (state.index >= els.length) {
    set({ playing: false, index: 0 });
    return;
  }
  const el = els[state.index];
  el.classList.add("speaking");
  const r = el.getBoundingClientRect();
  if (r.top < 90 || r.bottom > innerHeight - 20) el.scrollIntoView({ block: "center", behavior: "smooth" });
  const u = new SpeechSynthesisUtterance(el.textContent);
  const v = voice();
  if (v) u.voice = v;
  u.lang = v?.lang || "en-IN";
  u.rate = state.rate;
  u.onend = u.onerror = () => {
    if (tok !== token) return;
    set({ index: state.index + 1 });
    speak();
  };
  speechSynthesis.speak(u);
}

export const narrator = {
  supported,
  setTyper(t) {
    typer = t;
  },
  toggle(owner, targetId) {
    if (!supported()) return;
    if (state.owner === owner && state.playing) return narrator.pause();
    if (state.owner === owner && els.length && state.index > 0) {
      set({ playing: true });
      return speak();
    }
    const target = document.getElementById(targetId);
    if (!target) return;
    if (typer && target.contains(typer.el)) typer.finish();
    narrator.stop();
    els = [...target.querySelectorAll(".s")];
    set({ owner, playing: true, index: 0 });
    speak();
  },
  pause() {
    token++;
    speechSynthesis.cancel();
    set({ playing: false });
  },
  stop() {
    token++;
    if (supported()) speechSynthesis.cancel();
    els.forEach((e) => e.classList.remove("speaking"));
    els = [];
    set({ owner: null, playing: false, index: 0 });
  },
  setRate(rate) {
    set({ rate });
    if (state.playing) {
      token++;
      speechSynthesis.cancel();
      speak();
    }
  },
};

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const useNarrator = () => useSyncExternalStore(subscribe, () => state, () => INITIAL);
