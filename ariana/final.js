// Selección de elementos
const musicBtn = document.getElementById("playMusic");
const bgMusic = document.getElementById("bgMusic");

const surpriseBtn = document.getElementById("showSurprise");
const surpriseBox = document.getElementById("surpriseBox");
const openImageBtn = document.getElementById("openImage");
const closeSurpriseBtn = document.getElementById("closeSurprise");

const imageModal = document.getElementById("imageModal");
const closeImageBtn = document.getElementById("closeImage");

const rosesBtn = document.getElementById("makeRoses");
const homeBtn = document.getElementById("homeBtn"); // volver al inicio

let musicPlaying = false;

// 🎵 Música
musicBtn.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "🎶 Música";
  } else {
    bgMusic.play();
    musicBtn.textContent = "⏸️ Pausar";
  }
  musicPlaying = !musicPlaying;
});

// 🎁 Sorpresa: abrir modal
surpriseBtn.addEventListener("click", () => {
  surpriseBox.style.display = "block";
});

// Cerrar sorpresa
closeSurpriseBtn.addEventListener("click", () => {
  surpriseBox.style.display = "none";
});

// Abrir imagen desde modal sorpresa
openImageBtn.addEventListener("click", () => {
  imageModal.style.display = "block";
  surpriseBox.style.display = "none"; // ocultar sorpresa
});

// Cerrar modal de imagen
closeImageBtn.addEventListener("click", () => {
  imageModal.style.display = "none";
});

// 🌹 Caer rosas manual
rosesBtn.addEventListener("click", dropRoses);

// Función para crear rosas
function dropRoses() {
  for (let i = 0; i < 15; i++) {
    let rose = document.createElement("div");
    rose.classList.add("rose");
    rose.textContent = "🌹   🌻 ";
    rose.style.left = Math.random() * window.innerWidth + "px";
    rose.style.animationDuration = (3 + Math.random() * 2) + "s";
    document.body.appendChild(rose);

    setTimeout(() => {
      rose.remove();
    }, 5000);
  }
}

// Rosas cayendo automáticamente cada 1.5s
setInterval(dropRoses, 1500);

// ⬅️ Volver al inicio
homeBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});

// 🌸 Mostrar datos del usuario desde localStorage
document.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("userData"));
  const welcomeTitle = document.getElementById("welcome-title");

  if (data && welcomeTitle) {
    welcomeTitle.textContent = `🌸 ¡Bienvenida! Naciste el ${data.day}/${data.month}/${data.year} 🌸`;
  }
});

