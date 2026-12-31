// Comparaciones y condicionales
//if , else if, else

const altura = 40
if (altura < 50) { console.log('No') }
else if (altura < 60) { console.log('Necesita de un adulto') }
else { console.log('Si') }

// && , || , !

const tieneGato = false
const tienePerro = false

console.log(tieneGato, !tieneGato)

if (tieneGato && tienePerro) { console.log('Es mi amigo') }
else if (!tieneGato || tienePerro) { console.log('Podria ser mi amigo') }
else { console.log('No es amigo') }