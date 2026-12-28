(() => {
  const audio = document.getElementById('audio-player');
  const playBtn = document.getElementById('play-btn');
  const seekSlider = document.getElementById('seek-slider');
  const curTimeLabel = document.getElementById('current-time');
  const durTimeLabel = document.getElementById('duration-time');
  const statusText = document.getElementById('status-text-value');
  const prevBtn = document.getElementById('prev-btn');
  const nextTrackBtn = document.getElementById('next-btn');
  const backBtn = document.getElementById('backBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!audio || !playBtn || !seekSlider) return;

  const formatTime = (value) => {
    if (!Number.isFinite(value) || value < 0) return '0:00';
    const seconds = Math.floor(value);
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  };

  const setStatus = (playing) => {
    playBtn.textContent = playing ? 'Ⅱ' : '▶';
    playBtn.setAttribute('aria-label', playing ? 'Pause audio' : 'Play audio');
    if (statusText) statusText.textContent = playing ? '♫ PLAYING ♫' : 'PAUSED';
  };

  const syncDuration = () => {
    if (!Number.isFinite(audio.duration)) return;
    seekSlider.max = String(Math.floor(audio.duration));
    if (durTimeLabel) durTimeLabel.textContent = formatTime(audio.duration);
  };

  audio.addEventListener('loadedmetadata', syncDuration);
  audio.addEventListener('durationchange', syncDuration);
  audio.addEventListener('timeupdate', () => {
    seekSlider.value = String(Math.floor(audio.currentTime || 0));
    if (curTimeLabel) curTimeLabel.textContent = formatTime(audio.currentTime);
  });
  audio.addEventListener('play', () => setStatus(true));
  audio.addEventListener('pause', () => setStatus(false));
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    seekSlider.value = '0';
    if (curTimeLabel) curTimeLabel.textContent = '0:00';
    setStatus(false);
  });
  audio.addEventListener('error', () => {
    setStatus(false);
    if (statusText) statusText.textContent = 'AUDIO UNAVAILABLE';
  });

  playBtn.addEventListener('click', async () => {
    if (audio.paused) {
      try { await audio.play(); }
      catch {
        setStatus(false);
        if (statusText) statusText.textContent = 'TAP TO TRY AGAIN';
      }
    } else {
      audio.pause();
    }
  });

  seekSlider.addEventListener('input', () => {
    if (!Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.min(Number(seekSlider.value), audio.duration);
    if (curTimeLabel) curTimeLabel.textContent = formatTime(audio.currentTime);
  });

  // This page currently contains one track: Previous restarts it; Next finishes it.
  prevBtn?.addEventListener('click', () => {
    audio.currentTime = 0;
    if (curTimeLabel) curTimeLabel.textContent = '0:00';
    seekSlider.value = '0';
  });
  nextTrackBtn?.addEventListener('click', () => {
    if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration;
    else audio.pause();
  });

  const navigateWithFade = (url) => {
    document.body.classList.add('fadeout');
    window.setTimeout(() => { window.location.href = url; }, 450);
  };
  backBtn?.addEventListener('click', () => navigateWithFade('SpecialCard.html'));
  nextBtn?.addEventListener('click', () => navigateWithFade('ThankYouCard.html'));
  setStatus(false);
})();
