// ============================================================
// 1. Datos
// ============================================================

let titulo = "Mesa de sonidos";
let volumen = 0.5; // de 0 (nada) a 1 (máximo)


// ============================================================
// 2. BUSCAR LAS PARTES DE LA PÁGINA
// ============================================================

const pads = document.querySelectorAll(".pad");
const botonSilenciar = document.querySelector("#silenciar");

document.querySelector("#titulo").textContent = titulo;

// ============================================================
// 3. QUÉ PASA AL TOCAR UN PAD
// ============================================================

function tocarPad(pad) {
  console.log("Tocaste:", pad.dataset.sonido);
  reproducir(pad.dataset.sonido);
  iluminar(pad);
}

for (const pad of pads) {
  pad.addEventListener("click", () => tocarPad(pad));
}

document.addEventListener("keydown", (evento) => {
  if (evento.repeat || evento.ctrlKey || evento.metaKey || evento.altKey) return;

  for (const pad of pads) {
    if (pad.dataset.tecla === evento.code) tocarPad(pad);
  }
});

// Pone la clase "activo" y la quita un momento después
const temporizadores = new Map();

function iluminar(pad) {
  clearTimeout(temporizadores.get(pad));
  pad.classList.add("activo");
  temporizadores.set(pad, setTimeout(() => pad.classList.remove("activo"), 250));
}


// ============================================================
// 4. SILENCIAR
// Solo baja el volumen general: los pads se siguen iluminando.
// ============================================================

let silenciado = false;

botonSilenciar.addEventListener("click", () => {
  silenciado = !silenciado;
  botonSilenciar.textContent = silenciado ? "Activar sonido" : "Silenciar";
  botonSilenciar.setAttribute("aria-pressed", silenciado);
  if (salida) salida.gain.value = silenciado ? 0 : volumen;
});


// ============================================================
// 5. FABRICAR LOS SONIDOS 
// No hay archivos de audio: el navegador genera cada sonido.
// ============================================================

let audio;  // el "motor" de sonido del navegador
let salida; // el volumen general

// El navegador solo permite sonido después de un clic o una tecla,
// por eso el motor se enciende al tocar el primer pad.
function encenderAudio() {
  if (!audio) {
    audio = new AudioContext();
    salida = audio.createGain();
    salida.gain.value = silenciado ? 0 : volumen;
    salida.connect(audio.destination);
  }
  if (audio.state === "suspended") audio.resume();
}

function desvanecer(fuerza, duracion) {
  const control = audio.createGain();
  control.gain.setValueAtTime(fuerza, audio.currentTime);
  control.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duracion);
  control.connect(salida);
  return control;
}

// forma: sine
function nota(frecuencia, duracion, forma = "triangle", fuerza = 0.6) {
  const oscilador = audio.createOscillator();
  oscilador.type = forma;
  oscilador.frequency.value = frecuencia;
  oscilador.connect(desvanecer(fuerza, duracion));
  oscilador.start();
  oscilador.stop(audio.currentTime + duracion);
  return oscilador;
}

function ruido(duracion, agudoDesde, fuerza) {
  const muestras = audio.createBuffer(1, audio.sampleRate * duracion, audio.sampleRate);
  const datos = muestras.getChannelData(0);
  for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;

  const fuente = audio.createBufferSource();
  const filtro = audio.createBiquadFilter();
  fuente.buffer = muestras;
  filtro.type = "highpass";
  filtro.frequency.value = agudoDesde;
  fuente.connect(filtro).connect(desvanecer(fuerza, duracion));
  fuente.start();
}

const sonidos = {
  do: () => nota(261.63, 7),
  mi: () => nota(329.63, 0.7),
  sol: () => nota(392, 0.7),
  doAgudo: () => nota(523.25, 0.7),
  bombo: () => {
    const golpe = nota(160, 0.4, "sine", 1);
    golpe.frequency.exponentialRampToValueAtTime(45, audio.currentTime + 0.15);
  },
  caja: () => {
    ruido(0.2, 1200, 0.6);
    nota(190, 0.12, "triangle", 0.5);
  },
  platillo: () => ruido(0.12, 7000, 0.5),
  campana: () => {
    nota(880, 3, "sine", 0.4);
    nota(1320, 3, "sine", 0.25);
  },
};

function reproducir(nombre) {
  encenderAudio();
  sonidos[nombre]();
}
