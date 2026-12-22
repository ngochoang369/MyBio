import { L, onCleanup } from './dom';
import { profile, formatTime, safeStorageGet, safeStorageSet, nextFrame, getShareUrl } from './utils';
const $ = (id: string): any => document.getElementById(id);

/* ---------- Trình phát nhạc ---------- */

export function initMusicPlayer() {
  const playerCard = $("musicPlayer");
  const playBtn = $("musicPlayBtn");
  const progressSlider = $("musicProgress");
  const volumeSlider = $("musicVolume");
  const muteBtn = $("musicMuteBtn");
  const currentTimeEl = $("musicCurrentTime");
  const durationEl = $("musicDuration");
  const modeTag = $("musicModeTag");

  const dynamicPill = $("dynamicMusicPill");
  const pillPlayBtn = $("pillPlayBtn");

  $("musicTitle").textContent = profile.music.title;
  $("musicArtist").textContent = profile.music.artist;
  $("musicCover").src = profile.music.cover;

  if (dynamicPill) {
    $("pillTitle").textContent = profile.music.title;
    $("pillArtist").textContent = profile.music.artist;
    $("pillCover").src = profile.music.cover;
  }

  const hasAudioFile = Boolean(profile.music.audioSrc && profile.music.audioSrc.trim());
  let audioEl = null;
  let useSynthFallback = !hasAudioFile;

  const SYNTH_DURATION = 168; // 2:48
  let synthCtx = null;
  let synthGain = null;
  let synthTimer = null;
  let synthChordTimer = null;
  let synthRunning = false;
  let synthCurrentTime = 0;

  let isPlaying = false;
  let isMuted = false;
  let seeking = false;
  let savedVolume = Number(volumeSlider.value) / 100 || 0.75; // khớp với slider ngay từ đầu

  function syncDynamicPill(playing) {
    if (!dynamicPill) return;
    dynamicPill.classList.toggle("is-playing", playing);
    if (playing) {
      dynamicPill.hidden = false;
      nextFrame(() => dynamicPill.classList.add("is-visible"));
    } else {
      dynamicPill.classList.remove("is-visible");
      setTimeout(() => {
        if (!dynamicPill.classList.contains("is-visible")) dynamicPill.hidden = true;
      }, 360);
    }
  }

  function setPlayingUi(playing) {
    isPlaying = playing;
    playerCard.classList.toggle("is-playing", playing);
    syncDynamicPill(playing);
  }

  if (hasAudioFile) {
    audioEl = new Audio(profile.music.audioSrc);
    audioEl.preload = "metadata";
    audioEl.volume = savedVolume;

    L(audioEl).addEventListener("loadedmetadata", () => {
      durationEl.textContent = formatTime(audioEl.duration);
      modeTag.textContent = "Hi-Fi Audio";
    });

    L(audioEl).addEventListener("timeupdate", () => {
      if (!audioEl.duration || seeking) return;
      progressSlider.value = (audioEl.currentTime / audioEl.duration) * 100;
      currentTimeEl.textContent = formatTime(audioEl.currentTime);
    });

    L(audioEl).addEventListener("ended", () => {
      setPlayingUi(false);
      progressSlider.value = 0;
      currentTimeEl.textContent = "0:00";
    });

    L(audioEl).addEventListener("error", () => {
      useSynthFallback = true;
      durationEl.textContent = formatTime(SYNTH_DURATION);
      modeTag.textContent = "Ambient Synth";
      if (isPlaying) startSynthAudio();
    });
  } else {
    durationEl.textContent = formatTime(SYNTH_DURATION);
    modeTag.textContent = "Ambient Synth";
  }

  function startSynthAudio() {
    if (synthRunning) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    synthRunning = true;

    if (!synthCtx) {
      synthCtx = new AudioContextClass();
      synthGain = synthCtx.createGain();
      synthGain.gain.value = isMuted ? 0 : savedVolume * 0.16;
      synthGain.connect(synthCtx.destination);
    }
    if (synthCtx.state === "suspended") synthCtx.resume();

    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 349.23] // G7
    ];
    let chordIndex = 0;

    function playWarmChord() {
      if (!synthCtx || !isPlaying) return;
      const now = synthCtx.currentTime;
      const freqs = chords[chordIndex % chords.length];
      chordIndex += 1;

      freqs.forEach((freq) => {
        const osc = synthCtx.createOscillator();
        const noteGain = synthCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.22, now + 0.45);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);

        osc.connect(noteGain);
        noteGain.connect(synthGain);
        osc.start(now);
        osc.stop(now + 2.8);
      });
    }

    playWarmChord();
    clearInterval(synthChordTimer);
    synthChordTimer = setInterval(playWarmChord, 2800);

    clearInterval(synthTimer);
    synthTimer = setInterval(() => {
      synthCurrentTime += 1;
      if (synthCurrentTime >= SYNTH_DURATION) synthCurrentTime = 0;
      if (!seeking) {
        progressSlider.value = (synthCurrentTime / SYNTH_DURATION) * 100;
        currentTimeEl.textContent = formatTime(synthCurrentTime);
      }
    }, 1000);
  }

  function stopSynthAudio() {
    synthRunning = false;
    clearInterval(synthTimer);
    clearInterval(synthChordTimer);
  }

  async function togglePlayPause() {
    if (!isPlaying) {
      setPlayingUi(true);
      if (!useSynthFallback && audioEl) {
        try {
          await audioEl.play();
        } catch {
          useSynthFallback = true;
          modeTag.textContent = "Ambient Synth";
          durationEl.textContent = formatTime(SYNTH_DURATION);
          startSynthAudio();
        }
      } else {
        startSynthAudio();
      }
    } else {
      setPlayingUi(false);
      if (!useSynthFallback && audioEl) audioEl.pause();
      else stopSynthAudio();
    }
  }

  L(playBtn).addEventListener("click", togglePlayPause);

  if (pillPlayBtn) {
    L(pillPlayBtn).addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlayPause();
    });
  }

  if (dynamicPill) {
    L(dynamicPill).addEventListener("click", () => {
      playerCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Không để timeupdate/đồng hồ synth ghi đè khi người dùng đang kéo thanh tiến độ
  ["pointerdown", "touchstart"].forEach((ev) =>
    L(progressSlider).addEventListener(ev, () => (seeking = true), { passive: true })
  );
  ["pointerup", "pointercancel", "touchend", "change"].forEach((ev) =>
    L(progressSlider).addEventListener(ev, () => (seeking = false))
  );

  L(progressSlider).addEventListener("input", (e) => {
    const pct = Number((e.target as any).value) / 100;
    if (!useSynthFallback && audioEl && audioEl.duration) {
      audioEl.currentTime = pct * audioEl.duration;
    } else {
      synthCurrentTime = Math.floor(pct * SYNTH_DURATION);
      currentTimeEl.textContent = formatTime(synthCurrentTime);
    }
  });

  L(volumeSlider).addEventListener("input", (e) => {
    savedVolume = Number((e.target as any).value) / 100;
    isMuted = savedVolume === 0;
    muteBtn.classList.toggle("is-muted", isMuted);
    if (audioEl) audioEl.volume = savedVolume;
    if (synthGain && synthCtx) {
      synthGain.gain.setTargetAtTime(savedVolume * 0.16, synthCtx.currentTime, 0.05);
    }
  });

  L(muteBtn).addEventListener("click", () => {
    isMuted = !isMuted;
    if (!isMuted && savedVolume === 0) savedVolume = 0.75;
    const v = isMuted ? 0 : savedVolume;
    muteBtn.classList.toggle("is-muted", isMuted);
    volumeSlider.value = Math.round(v * 100);
    if (audioEl) audioEl.volume = v;
    if (synthGain && synthCtx) {
      synthGain.gain.setTargetAtTime(v * 0.16, synthCtx.currentTime, 0.05);
    }
  });

  onCleanup(() => {
    if (audioEl) audioEl.pause();
    clearInterval(synthChordTimer);
    clearInterval(synthTimer);
    if (synthCtx) synthCtx.close();
  });
}
