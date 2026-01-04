/* ============================
   Cursor gradient
   ============================ */
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth) * 100;
  const y = (e.clientY / window.innerHeight) * 100;
  document.body.style.setProperty("--x", `${x}%`);
  document.body.style.setProperty("--y", `${y}%`);
});


/* ============================
   Dark mode toggle + knoptekst + onthouden
   ============================ */
const toggle = document.getElementById("darkToggle");

function updateButtonText() {
  if (document.body.classList.contains("dark")) {
    toggle.textContent = "Light mode";
  } else {
    toggle.textContent = "Dark mode";
  }
}

// Check opgeslagen voorkeur bij laden
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark");
}
updateButtonText();

// Klik op knop
if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("darkMode", "enabled");
    } else {
      localStorage.setItem("darkMode", "disabled");
    }

    updateButtonText();
  });
}


/* ============================
   Scroll animatie fade-in
   ============================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));


/* ============================
   Lightbox functies
   ============================ */
function openLightbox(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  lightboxImg.src = img.src;
  lightbox.style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
