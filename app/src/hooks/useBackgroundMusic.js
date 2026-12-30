import { useEffect, useRef } from "react";
import trackUrl from "../assets/bgm.mp3";

const FADE_IN = 2;
const FADE_OUT = 0.5;
const GESTURES = ["pointerdown", "pointerup", "touchend", "click", "keydown"];

// iOS mutes Web Audio while the phone is on silent unless the page asks for
// "playback". That also pauses other apps' music, so it is held only while the
// track is wanted. Only Safari has this API; other browsers need nothing.
function setAudioSession(type) {
  if (navigator.audioSession) navigator.audioSession.type = type;
}

// Web Audio rather than <audio>: iOS Safari ignores media element volume, and
// once the context is unlocked a buffer can start outside a user gesture
// (hashchange runs after the click that caused it).
function createPlayer() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  let context;
  let buffer;
  let loading;
  let playing; // { source, gain, startedAt }
  let fading; // source that is on its way out
  let idleTimer;
  let active = false;

  const wanted = () => active && !document.hidden;

  const listen = (method) =>
    GESTURES.forEach((type) => window[method](type, unlock, true));

  function getContext() {
    if (!context && AudioContext) {
      context = new AudioContext();
      context.addEventListener("statechange", onStateChange);
    }
    return context;
  }

  function onStateChange() {
    if (context.state === "running") {
      listen("removeEventListener");
      start();
    } else if (wanted()) {
      // Blocked or interrupted: the next interaction tries again.
      listen("addEventListener");
    }
  }

  function resume() {
    context.resume().then(onStateChange, () => {});
  }

  // Leaves the audio hardware alone while there is nothing to play.
  function suspendWhenIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(
      () => {
        if (wanted()) return;
        context?.suspend().catch(() => {});
        setAudioSession("auto");
      },
      FADE_OUT * 1000 + 100,
    );
  }

  function unlock() {
    if (!getContext()) return;
    // Older iOS only unlocks once a source has started inside a gesture.
    const silence = context.createBufferSource();
    silence.buffer = context.createBuffer(1, 1, context.sampleRate);
    silence.connect(context.destination);
    silence.start();
    resume();
    if (!wanted()) suspendWhenIdle();
  }

  function load() {
    loading ??= fetch(trackUrl)
      .then((response) => {
        if (!response.ok) throw new Error(response.statusText);
        return response.arrayBuffer();
      })
      .then((data) => context.decodeAudioData(data))
      .then((decoded) => {
        buffer = decoded;
        start();
      })
      .catch(() => {
        loading = undefined;
      });
  }

  function start() {
    if (playing || !buffer || !wanted() || context.state !== "running") return;
    fading?.stop();
    fading = undefined;
    const source = context.createBufferSource();
    const gain = context.createGain();
    const now = context.currentTime;
    source.buffer = buffer;
    source.loop = true;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(1, now + FADE_IN);
    source.connect(gain).connect(context.destination);
    source.start();
    playing = { source, gain, startedAt: now };
  }

  function stop() {
    if (!playing) return;
    const { source, gain, startedAt } = playing;
    const now = context.currentTime;
    // Where the fade-in has got to; not every browser reports it on the node.
    const level = Math.min(1, (now - startedAt) / FADE_IN);
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(level, now);
    gain.gain.linearRampToValueAtTime(0, now + FADE_OUT);
    source.stop(now + FADE_OUT);
    playing = undefined;
    fading = source;
  }

  function play() {
    setAudioSession("playback");
    if (!getContext()) return;
    listen("addEventListener"); // removed again as soon as the context runs
    load();
    resume();
  }

  function onVisibilityChange() {
    if (!active) return;
    if (document.hidden) {
      context?.suspend().catch(() => {});
      setAudioSession("auto");
    } else play();
  }

  listen("addEventListener");
  document.addEventListener("visibilitychange", onVisibilityChange);

  return {
    setActive(next) {
      if (next === active) return;
      active = next;
      if (!active) {
        stop();
        suspendWhenIdle();
      } else if (!document.hidden) play();
    },
    destroy() {
      active = false;
      clearTimeout(idleTimer);
      listen("removeEventListener");
      document.removeEventListener("visibilitychange", onVisibilityChange);
      context?.removeEventListener("statechange", onStateChange);
      context?.close().catch(() => {});
      setAudioSession("auto");
    },
  };
}

// Loops the background track while `active`, fading in on entry and out on exit.
export function useBackgroundMusic(active) {
  const player = useRef(null);

  useEffect(() => {
    player.current = createPlayer();
    return () => player.current.destroy();
  }, []);

  useEffect(() => {
    player.current.setActive(active);
  }, [active]);
}
