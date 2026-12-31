
let poblaciones = [12, 34, 46, 20, 53]; // en millones
const limite = 30;



let total = 0;    // acumulador: va sumando
let contador = 0; // contador: suma 1 cuando se cumple la condición

for (const poblacion of poblaciones) {
  total = total + poblacion;
  if (poblacion > limite) {
    contador = contador + 1;
  }
}

console.log("Total:", total, "Superan el límite:", contador);

const buscar = (id) => document.querySelector(id);
let vuelta = 0;

function reiniciar() {
  vuelta = 0;
  total = 0;
  contador = 0;
  buscar("#relato").textContent = "Antes de empezar: total y contador valen 0.";
  dibujar();
}

function darVuelta() {
  const poblacion = poblaciones[vuelta];
  const supera = poblacion > limite;
  total = total + poblacion;
  if (supera) contador = contador + 1;
  vuelta = vuelta + 1;
  buscar("#relato").textContent = `Vuelta ${vuelta}: suma ${poblacion}. ¿${poblacion} > ${limite}? ${supera ? "Sí, el contador sube." : "No, el contador se queda igual."}`;
  dibujar();
}

function dibujar() {
  buscar("#limite").textContent = limite;
  buscar("#lista").replaceChildren(...poblaciones.map((poblacion, i) => {
    const ficha = document.createElement("li");
    ficha.className = i === vuelta - 1 ? "ficha activa" : "ficha";
    const indice = document.createElement("small");
    indice.textContent = `[${i}]`;
    ficha.append(indice, String(poblacion));
    return ficha;
  }));
  buscar("#vacia").hidden = poblaciones.length > 0;
  buscar("#actual").textContent = vuelta === 0 ? "–" : poblaciones[vuelta - 1];
  buscar("#total").textContent = total;
  buscar("#contador").textContent = contador;
  buscar("#siguiente").disabled = vuelta >= poblaciones.length;
  if (poblaciones.length === 0) {
    buscar("#relato").textContent = "Lista vacía: el bucle da cero vueltas. El total es 0 y no hay error.";
  } else if (vuelta === poblaciones.length) {
    buscar("#relato").textContent += " Fin: no quedan elementos.";
  }
}

buscar("#siguiente").addEventListener("click", darVuelta);
buscar("#reiniciar").addEventListener("click", reiniciar);
buscar("#agregar").addEventListener("click", () => { poblaciones.push(28); reiniciar(); });
buscar("#vaciar").addEventListener("click", () => { poblaciones = []; reiniciar(); });
reiniciar();
