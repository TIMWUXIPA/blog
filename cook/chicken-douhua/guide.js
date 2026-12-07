document.querySelectorAll('.dish-clip').forEach((clip) => {
  const video = clip.querySelector('video');
  const summary = clip.querySelector('summary');
  const close = clip.querySelector('.dish-clip-close');
  close.hidden = false;
  close.addEventListener('click', () => {
    clip.open = false;
    summary.focus({ preventScroll: true });
    summary.scrollIntoView({ block: 'nearest' });
  });
  clip.addEventListener('toggle', () => {
    if (!clip.open) video.pause();
  });
});
