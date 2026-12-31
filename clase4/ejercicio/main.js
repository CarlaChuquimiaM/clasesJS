// CLASE 4. Comparaciones y condicionales

// Ejercicio 1. Entrada al cine
// La película es para mayores de 16. Si edad es 16 o más, muestra "Puedes pasar".
// Si no, muestra "No puedes pasar". Prueba con 15, 16 y 17.
const edad = 16;


// Ejercicio 2. Precio de la entrada
// Menos de 12 años: 20 Bs. De 12 a 17: 30 Bs. De 18 en adelante: 45 Bs.
// Prueba con 11, 12, 17 y 18.


// Ejercicio 3. Arregla esta nota
// Con nota = 95 debería salir "Excelente", pero sale "Aprobado". ¿Por qué?
const nota = 95;
if (nota >= 51) {
  console.log("Aprobado");
} else if (nota >= 90) {
  console.log("Excelente");
} else {
  console.log("Reprobado");
}


// Extra. Dos reglas a la vez
// Hay descuento si es estudiante O si tiene 60 años o más,
// pero NUNCA en feriado. Usa || , && y !
const esEstudiante = false;
const anios = 65;
const esFeriado = false;
