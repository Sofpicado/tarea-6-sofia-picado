// 1. Constante con color favorito
const colorFavorito = "Verde";
console.log(colorFavorito);

// 2. Promedio de notas
let promedio = 8.5;
console.log(promedio);

// 3. Booleano de aprobación
let aprobado = true;
console.log(aprobado);

// 4. Año actual y nacimiento
const anioActual = 2026;
const anioNacimiento = 2001;
let edad = anioActual - anioNacimiento;
console.log("Edad:", edad);

// 5. Array de comidas favoritas
let comidasFavoritas = ["Pizza", "Sushi", "Rice and beans"];
console.log(comidasFavoritas);

// 6. typeof con null
let variableNull = null;
console.log(typeof variableNull);

// 7. Lugar de nacimiento
let lugarNacimiento = "Heredia";
console.log(`Nací en ${lugarNacimiento}`);

// 8. Cadena con backticks
let nombre = "Sofia";
let pais = "Costa Rica";
console.log(`Nombre: ${nombre}, Edad: ${edad}, País: ${pais}`);

// 9. parseFloat
let piString = "3.1416";
let piNumero = parseFloat(piString);
console.log(piNumero);

// 10. Suma con y sin parseo
let a = 4;
let b = "6";
console.log("Sin parseo:", a + b); // concatena
console.log("Con parseo:", a + parseInt(b));