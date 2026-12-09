const images= [
    "Images/20261201_225545.jpg",
    "Images/20261201_225554.jpg",
    "Images/grunch.gif",
    "Images/IMG_8144.JPG",
    "Images/freinds.jpg",
    "Images/charlie.jpeg",
    "Images/IMG_20250902_005206.jpg",
    "Images/IMG-20251114-WA0001.jpg",
    "Images/IMG-20260127-WA0004.jpg",
    "Images/IMG-20260127-WA0011.jpg",
    "Images/caoilte.jpg",
    "Images/IMG-20260215-WA0004.jpg",
    "Images/IMG-20260415-WA0008.jpg",
    "Images/IMG-20260813-WA0031.jpg",
    "Images/charlie.jpeg",
    "Images/Screenshot_20261112_212231_WhatsApp.jpg",
    "Images/Snapchat-1779499350.jpg",
]

const MAX_CROP = 0.25;

function applyBg(url) {
  const img = new Image();
  img.onload = () => {
    const screenRatio = window.innerWidth / window.innerHeight;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    // Share of the photo that stays visible if it fills the screen
    const visible = Math.min(imgRatio / screenRatio, screenRatio / imgRatio);
    const cropped = 1 - visible;

    document.body.style.backgroundSize = cropped <= MAX_CROP ? "cover" : "contain";
    document.body.style.backgroundImage = `url("${url}")`;
  };
  img.src = url;
}

window.onload = () => {
  applyBg(images[0]);
  let i = 1;
  setInterval(() => {
    applyBg(images[i]);
    i = (i + 1) % images.length;
  }, 3200);
};

const music = document.getElementById("music");
music.volume = 0.5; // 0 to 1





document.querySelectorAll(".heading").forEach((heading) => {
  const text = heading.textContent.trim();
  heading.setAttribute("aria-label", text); 
  heading.textContent = "";

  let i = 0;
  for (const char of text) {
    if (char === " ") {
      heading.append(" ");  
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
    
    if (busy || i !== current) return;
    busy = true;

    if (i === 1) music.play().catch((err) => console.log("Music blocked:", err));

    card.classList.add("frenzy");

    card.addEventListener("animationend", () => {
      current++;

      if (current >= cards.length) {
        hideAll();
        return;
      }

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
