// CLASE 3. Soluciones

// Ejercicio 1
const producto = "Mochila";
const precio = 250;
const descuento = 20;
const rebaja = precio * descuento / 100;
const precioFinal = precio - rebaja;
console.log(`${producto}: antes ${precio} Bs, ahora ${precioFinal} Bs.`);

// Ejercicio 2
const entradaBuena = "45";
const entradaMala = "cuarenta";
console.log(Number(entradaBuena), Number.isNaN(Number(entradaBuena))); // 45 false
console.log(Number(entradaMala), Number.isNaN(Number(entradaMala)));   // NaN true

// Ejercicio 3
const escrito = "   BOLIVIA ";
const limpio = escrito.trim().toLowerCase();
console.log(limpio);                 // bolivia
console.log(limpio.includes("bol")); // true

// Extra
console.log("5" + 3);     // "53": con un texto, + pega
console.log("5" * 3);     // 15: * solo sabe multiplicar, así que convierte
console.log(2 + 3 * 4);   // 14: primero la multiplicación
console.log((2 + 3) * 4); // 20: los paréntesis mandan

