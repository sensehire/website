/* Short videos. The page holds a picture with one play button. The player, the video and its captions arrive
   only when the button is pressed. Nothing starts by itself. */
(function () {
  'use strict';
  const films = document.querySelectorAll('[data-video]');

  function player(film) {
    const source = film.querySelector('noscript');
    const holder = document.createElement('template');
    holder.innerHTML = source.textContent;
    const video = holder.content.querySelector('video');
    video.querySelector('source').addEventListener('error', () => {
      film.querySelector('.video__error').hidden = false;
      film.querySelector('details').open = true;
    });
    // One film at a time.
    video.addEventListener('play', () => {
      document.querySelectorAll('[data-video] video').forEach(other => { if (other !== video) other.pause(); });
    });
    source.replaceWith(video);
    // Leaving a tab hides its panel: a film nobody can see stops.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(() => {
        if (!video.paused && !video.offsetParent) video.pause();
      }).observe(video);
    }
    return video;
  }

  films.forEach(film => {
    const cover = film.querySelector('.video__cover');
    cover.hidden = false;
    cover.addEventListener('click', () => {
      const video = player(film);
      cover.hidden = true;
      if (video.textTracks[0]) video.textTracks[0].mode = 'showing';
      video.focus({ preventScroll: true });
      if (document.activeElement !== video) {
        video.tabIndex = -1;
        video.focus({ preventScroll: true });
      }
      const started = video.play();
      // A browser may refuse to start it: the player with its own controls stays.
      if (started) started.catch(() => {});
    });
  });
})();
