const images= [
    "Images/20261201_225545.jpg",
    "Images/20261201_225554.jpg",
    "Images/grunch.gif",
    "Images/IMG_8144.JPG",
    "Images/IMG_20250902_005206.jpg",
    "Images/IMG-20251114-WA0001.jpg",
    "Images/IMG-20260127-WA0004.jpg",
    "Images/IMG-20260127-WA0011.jpg",
    "Images/IMG-20260215-WA0004.jpg",
    "Images/IMG-20260415-WA0008.jpg",
    "Images/IMG-20260813-WA0031.jpg",
    "Images/Screenshot_20261112_212231_WhatsApp.jpg",
    "Images/Snapchat-1779499350.jpg",
]

window.onload = () => {
  // preloading
  document.body.style.backgroundImage = `url(${images[0]})`
  document.querySelector('.hidden').src = images[1]
  let i = 1
  setInterval(() => {
    document.body.style.backgroundImage = `url(${images[i++]})`

    if (i === images.length) i = 0
    else {
      // preload the next image, so that it transitions smoothly
      document.querySelector('.hidden').src = images[i]
    }
  }, 3200)
}

const music = document.getElementById("music");
music.volume = 0.5; // 0 to 1

music.play().catch(() => {
  // Blocked by the browser: start on the first click or key press instead
  const start = () => music.play().catch(() => {});
  document.addEventListener("click", start, { once: true });
  document.addEventListener("keydown", start, { once: true });
});


// Wrap each letter in a span and give it an index for the rainbow color
document.querySelectorAll(".heading").forEach((heading) => {
  const text = heading.textContent.trim();
  heading.setAttribute("aria-label", text); // screen readers read the sentence, not letter by letter
  heading.textContent = "";

  let i = 0;
  for (const char of text) {
    if (char === " ") {
      heading.append(" ");  // plain space keeps normal word wrapping
      continue;
    }
    const span = document.createElement("span");
    span.textContent = char;
    span.className = "letter";
    span.style.setProperty("--i", i++);
    span.setAttribute("aria-hidden", "true");
    heading.append(span);
  }
});


const cards = document.querySelectorAll(".card");
let current = 0;
let busy = false;

function hideAll() {
  cards.forEach((card) => {
    card.hidden = true;
    card.classList.remove("frenzy", "appear");
  });
}

cards.forEach((card, i) => {
  card.addEventListener("click", () => {
    // Ignore clicks mid-animation, and clicks on anything but the active card
    if (busy || i !== current) return;
    busy = true;

    card.classList.add("frenzy");

    card.addEventListener("animationend", () => {
      current++;

      // Fourth click done: hide every div
      if (current >= cards.length) {
        hideAll();
        return;
      }

      // Otherwise swap to the next card
      card.hidden = true;
      card.classList.remove("frenzy");

      const next = cards[current];
      next.hidden = false;
      next.classList.add("appear");

      next.addEventListener("animationend", () => {
        next.classList.remove("appear");
        busy = false;
      }, { once: true });
    }, { once: true });
  });
});

