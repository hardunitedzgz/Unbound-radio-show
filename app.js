// Añadiremos aquí la URL pública del streaming cuando esté configurada en FreeSHOUTcast.
const STREAM_URL = "";
const audio = document.getElementById("audio");
const play = document.getElementById("play");
const status = document.getElementById("status");
const note = document.getElementById("stream-note");
if (STREAM_URL) {
  audio.src = STREAM_URL;
  play.disabled = false;
  status.textContent = "Emisión disponible";
  note.textContent = "Pulsa reproducir para escuchar la radio.";
  play.addEventListener("click", async () => {
    try {
      if (audio.paused) { await audio.play(); play.textContent = "Ⅱ"; status.textContent = "Reproduciendo en directo"; }
      else { audio.pause(); play.textContent = "▶"; status.textContent = "En pausa"; }
    } catch { status.textContent = "No se pudo iniciar la emisión"; }
  });
} else {
  status.textContent = "Emisión en configuración";
}