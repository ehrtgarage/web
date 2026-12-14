let audioCtx: AudioContext | null = null;
let decodedBuffer: AudioBuffer | null = null;
let trimmedStartSec = 0;
let trimmedPlaySec = 8.5;
let preloadStarted = false;
let activeSource: AudioBufferSourceNode | null = null;
let fallbackAudio: HTMLAudioElement | null = null;

const AUDIO_URL = "/audio/engine-start.mp3";

/**
 * Finds the exact first audible transient so leading silence is skipped completely.
 */
function detectAudioBounds(buffer: AudioBuffer): {
  startSec: number;
  durationSec: number;
} {
  const ch = buffer.getChannelData(0);
  const sr = buffer.sampleRate;
  const threshold = 0.035;
  let firstSample = 0;

  for (let i = 0; i < ch.length; i++) {
    if (Math.abs(ch[i]) >= threshold) {
      // Back up 15ms so the very initial crank attack isn't clipped
      firstSample = Math.max(0, i - Math.floor(sr * 0.015));
      break;
    }
  }

  const startSec = firstSample / sr;
  const remaining = Math.max(1, buffer.duration - startSec);
  const durationSec = Math.min(8.5, remaining);
  return { startSec, durationSec };
}

/**
 * Preloads & decodes the starter audio silently in the background on mount
 * so clicking the ignition button produces sound in < 5ms with zero dead air.
 */
export function preloadStarterSound(): void {
  if (typeof window === "undefined" || preloadStarted) return;
  preloadStarted = true;

  // Prepare pre-buffered HTMLAudio fallback as well
  try {
    fallbackAudio = new Audio(AUDIO_URL);
    fallbackAudio.preload = "auto";
    fallbackAudio.load();
  } catch {
    // Ignore
  }

  (async () => {
    try {
      const res = await fetch(AUDIO_URL);
      if (!res.ok) return;
      const arr = await res.arrayBuffer();
      const OfflineCtx =
        window.OfflineAudioContext ||
        (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
          .webkitOfflineAudioContext;
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

      const decoder = OfflineCtx ? new OfflineCtx(1, 44100, 44100) : Ctx ? new Ctx() : null;
      if (!decoder) return;

      const buf = await decoder.decodeAudioData(arr);
      const bounds = detectAudioBounds(buf);
      decodedBuffer = buf;
      trimmedStartSec = bounds.startSec;
      trimmedPlaySec = bounds.durationSec;

      if (!OfflineCtx && "close" in decoder) {
        (decoder as AudioContext).close().catch(() => {});
      }
    } catch {
      // Fallback HTMLAudio will still handle playback
    }
  })();
}

export function playStarterSound(): void {
  if (typeof window === "undefined") return;
  stopStarterSound();

  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (decodedBuffer && Ctx) {
    try {
      if (!audioCtx) {
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }

      const source = audioCtx.createBufferSource();
      source.buffer = decodedBuffer;

      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;
      const fadeStart = Math.max(0.5, trimmedPlaySec - 0.7);
      gain.gain.setValueAtTime(0.85, now);
      gain.gain.setValueAtTime(0.85, now + fadeStart);
      gain.gain.linearRampToValueAtTime(0.001, now + trimmedPlaySec);

      source.connect(gain);
      gain.connect(audioCtx.destination);

      activeSource = source;
      source.onended = () => {
        if (activeSource === source) {
          activeSource = null;
        }
      };

      source.start(0, trimmedStartSec, trimmedPlaySec);
      return;
    } catch {
      // Fall through to HTMLAudio fallback
    }
  }

  // Instant HTMLAudio fallback if clicked before WebAudio decode finishes
  try {
    if (!fallbackAudio) {
      fallbackAudio = new Audio(AUDIO_URL);
      fallbackAudio.preload = "auto";
    }
    fallbackAudio.pause();
    fallbackAudio.currentTime = 0.85;
    fallbackAudio.volume = 0.82;
    const playPromise = fallbackAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  } catch {
    // Ignore
  }
}

export function stopStarterSound(): void {
  if (activeSource) {
    try {
      activeSource.stop();
      activeSource.disconnect();
    } catch {
      // Ignore already stopped
    }
    activeSource = null;
  }
  if (fallbackAudio) {
    try {
      fallbackAudio.pause();
      fallbackAudio.currentTime = 0;
    } catch {
      // Ignore
    }
  }
}
