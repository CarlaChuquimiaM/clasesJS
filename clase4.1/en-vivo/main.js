// Array y bucles
const notas = [40, 50, 60, 70, 80, 90]
// console.log(notas.length)
cantidad = notas.length
// console.log(notas[notas.length - 1])

// for

for (const nota of notas) {
    console.log(nota)
}

let i = 0
for (i; i < notas.length; i++) {
    console.log(notas[i])
}

let contador=0
for (const nota of notas) {
    contador=contador+nota
}
console.log('Suma: '+contador/notas.length)