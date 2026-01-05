// 1. Positivo, negativo o cero
let numero = -5;
if (numero > 0) console.log("Positivo");
else if (numero < 0) console.log("Negativo");
else console.log("Cero");

// 2. Entre 1 y 100
let valor = 50;
if (valor >= 1 && valor <= 100) console.log("Está entre 1 y 100");

// 3. Edad categorías
let edadPersona = 20;
if (edadPersona <= 12) console.log("Niño");
else if (edadPersona <= 17) console.log("Adolescente");
else if (edadPersona <= 64) console.log("Adulto");
else console.log("Adulto mayor");

// 4. Divisible entre 3
let num = 9;
if (num % 3 === 0) console.log("Divisible entre 3");

// 5. Mayor de tres
let a2 = 10, b2 = 20, c2 = 15;
if (a2 > b2 && a2 > c2) console.log("a es mayor");
else if (b2 > c2) console.log("b es mayor");
else console.log("c es mayor");

// 6. Contraseña
let contrasena = "segura123";
if (contrasena.length >= 8) console.log("Contraseña válida");

// 7. Nota
let nota = 85;
if (nota >= 90) console.log("A");
else if (nota >= 80) console.log("B");
else if (nota >= 70) console.log("C");
else if (nota >= 60) console.log("D");
else console.log("F");

// 8. Edad para ingresar
let edadAcceso = 17;
if (edadAcceso >= 18) console.log("Puede ingresar");
else console.log("No puede ingresar");

// 9. Licencia y edad
let tieneLicencia = true;
let edadConducir = 20;
if (tieneLicencia && edadConducir >= 18) console.log("Puede conducir");

// 10. Comparación estricta
let x3 = 5, y3 = "5";
console.log(x3 == y3 ? "Iguales en valor" : "No iguales");
console.log(x3 === y3 ? "Estríctamente iguales" : "No estrictamente iguales");