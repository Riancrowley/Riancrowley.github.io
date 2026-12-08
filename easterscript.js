const music = document.getElementById("music");
music.volume = 0.5; // 0 to 1

music.play().catch(() => {
  // Blocked by the browser: start on the first click or key press instead
  const start = () => music.play().catch(() => {});
  document.addEventListener("click", start, { once: true });
  document.addEventListener("keydown", start, { once: true });
});