// Carta
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");

regalo.addEventListener("click", () => {
  modalCarta.classList.add("activo");
});

regalos.addEventListener("click", () => {
  modalCarta.classList.add("activo");
});

modalCarta.addEventListener("click", () => {
  modalCarta.classList.remove("activo");
});

// Todo Oscuro + Soplido + Canción
const overlay = document.querySelector(".overlay");
const soplido = document.getElementById("soplido");
const cancion = document.getElementById("cancion");
const llama = document.querySelector(".llama");

llama.addEventListener("click", () => {
  if (soplido) {
    soplido.currentTime = 0;
    soplido.play().catch((e) => console.warn("soplido.play() rejected:", e));
  } else {
    console.warn("Elemento #soplido no encontrado");
  }

  llama.style.animation = "apagar 0.5s forwards"; // forwards -> Ultimo frame (to)

  setTimeout(() => {
    if (cancion) {
      cancion.currentTime = 0;
      cancion.play().catch((e) => console.warn("cancion.play() rejected:", e));
    } else {
      console.warn("Elemento #cancion no encontrado");
    }

    if (overlay) overlay.classList.add("hidden");
  }, 1000);
});
