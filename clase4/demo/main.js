
const alturaMinima = 100;    
const alturaSinAdulto = 140; 
let mensaje;
let camino; // qué línea se ilumina en la página (0, 1, 2 o 3)

function decidir(altura, tieneEntrada, vaConAdulto) {
  if (!tieneEntrada) {
    mensaje = "Primero compra tu entrada.";
    camino = 0;
  } else if (altura < alturaMinima) {
    mensaje = "Todavía no tienes la altura.";
    camino = 1;
  } else if (altura < alturaSinAdulto && !vaConAdulto) {
    mensaje = "Necesitas ir con un adulto.";
    camino = 2;
  } else {
    mensaje = "¡Adelante, sube!";
    camino = 3;
  }
}

const lineas = document.querySelectorAll("#codigo span");
lineas[1].textContent = `else if (altura < ${alturaMinima})`;
lineas[2].textContent = `else if (altura < ${alturaSinAdulto} && !vaConAdulto)`;

function actualizar() {
  const altura = Number(document.querySelector("#altura").value);
  const tieneEntrada = document.querySelector("#entrada").checked;
  const vaConAdulto = document.querySelector("#acompanado").checked;

  decidir(altura, tieneEntrada, vaConAdulto);

  document.querySelector("#valor-altura").textContent = altura;
  const cartel = document.querySelector("#mensaje");
  cartel.textContent = mensaje;
  cartel.className = camino === 3 ? "grande bien" : "grande mal";
  lineas.forEach((linea, i) => linea.classList.toggle("activa", i === camino));
}

document.addEventListener("input", actualizar);
actualizar();
