
const producto = "  Mochila  "; // tiene espacios de más: trim() los quita
const moneda = "Bs";

function hacerTicket(textoPrecio, textoDescuento) {
  const precio = Number(textoPrecio);
  const descuento = Number(textoDescuento);

  if (Number.isNaN(precio) || Number.isNaN(descuento)) {
    return "Eso no es un número. Revisa lo que escribiste.";
  }

  const rebaja = precio * descuento / 100;
  const precioFinal = precio - rebaja;

  return `${producto.trim()}: pagas ${precioFinal} ${moneda} y ahorras ${rebaja} ${moneda}.`;
}



const buscar = (id) => document.querySelector(id);

function actualizar() {
  const ticket = hacerTicket(buscar("#precio").value, buscar("#descuento").value);
  buscar("#ticket").textContent = ticket;
  buscar("#ticket").classList.toggle("mal", ticket.startsWith("Eso no"));
  
  const a = buscar("#a").value;
  const b = buscar("#b").value;
  const pegado = a + b;
  const sumado = Number(a) + Number(b);

  buscar("#pegado").textContent = `"${pegado}"`;
  buscar("#tipo-pegado").textContent = typeof pegado;
  buscar("#sumado").textContent = sumado;
  buscar("#tipo-sumado").textContent = typeof sumado;
}

document.addEventListener("input", actualizar);
actualizar();
