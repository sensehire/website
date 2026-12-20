/* A single native dialog preserves focus and lets small screens pan the full capture. */
(function () {
  const triggers = document.querySelectorAll('[data-full]');
  if (!triggers.length) return;
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Product screenshot with sample data');
  viewer.innerHTML = '<header><strong>Sample data</strong><button class="btn btn--secondary btn--sm" type="button">Zoom in</button><button class="btn btn--primary btn--sm" type="button" autofocus>Close</button></header><section tabindex="0" aria-label="Product screenshot"></section>';
  const [zoom, close] = viewer.querySelectorAll('button');
  const frame = viewer.querySelector('section');
  const image = new Image();

  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  function setZoom(enlarge) {
    frame.classList.toggle('zoomed', enlarge);
    zoom.textContent = enlarge ? 'Fit image' : 'Zoom in';
    frame.scrollTo(0, 0);
  }
  zoom.addEventListener('click', () => setZoom(!frame.classList.contains('zoomed')));
  triggers.forEach(button => {
    button.addEventListener('click', () => {
      image.alt = button.closest('figure').querySelector('img').alt;
      image.src = button.dataset.full;
      if (!viewer.isConnected) {
        frame.append(image);
        document.body.append(viewer);
      }
      setZoom(false);
      viewer.showModal();
    });
  });
})();
