function revealTranscript(hash) {
  const target = document.getElementById(hash.slice(1));
  const details = target?.closest('details');
  if (details instanceof HTMLDetailsElement) details.open = true;
  return target;
}

document.querySelectorAll('a[data-page-index]').forEach((link) => {
  link.addEventListener('click', () => revealTranscript(link.hash));
});

if (location.hash) {
  const target = revealTranscript(location.hash);
  if (target?.closest('details')) requestAnimationFrame(() => target.scrollIntoView());
}