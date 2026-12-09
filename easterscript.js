const music = document.getElementById("music");
music.volume = 0.6; 

music.play().catch(() => {
  
  const start = () => music.play().catch(() => {});
  document.addEventListener("click", start, { once: true });
  document.addEventListener("keydown", start, { once: true });
});