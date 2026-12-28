// OPeraciones
const precio = 200
const desc = 15 //porcentaje
const rebaja = precio * desc / 100

const precioFinal = precio - rebaja

// console.log(precioFinal)

// Convertir comprobar
const valor = '45'
const numero = Number(valor)

console.log(valor + 5)
console.log(numero + 5)

// Huecos y limpieza de texto
const producto = '   Mochila   '

console.log(producto)
console.log(producto.trim())
console.log(`${producto.trim()}: vale ${valor} Bs.`)

console.log(producto.toLowerCase())
console.log(producto.toUpperCase())

const producto2 = 'mesa de MaDerA'
console.log(producto2.includes('madera'))

const esMadera = producto2.includes('madera')
console.log(esMadera ? 'El producto es de madera' : 'No es de madera')

// undefined y null

const anio=2000;

let telefono;
console.log(telefono)

telefono=null
console.log(telefono)