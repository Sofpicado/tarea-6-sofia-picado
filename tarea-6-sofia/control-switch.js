// 1. Mes
let mes = 3;
switch(mes) {
  case 1: console.log("Enero"); break;
  case 2: console.log("Febrero"); break;
  case 3: console.log("Marzo"); break;
  default: console.log("Otro mes");
}

// 2. Menú restaurante
let opcion = 2;
switch(opcion) {
  case 1: console.log("Pizza"); break;
  case 2: console.log("Hamburguesa"); break;
  case 3: console.log("Ensalada"); break;
  default: console.log("Opción inválida");
}

// 3. Día laboral o fin de semana
let dia = 6;
switch(dia) {
  case 1: case 2: case 3: case 4: case 5:
    console.log("Día laboral"); break;
  case 6: case 7:
    console.log("Fin de semana"); break;
}

// 4. Tipo de usuario
let usuario = "editor";
switch(usuario) {
  case "admin": console.log("Acceso total"); break;
  case "editor": console.log("Acceso limitado"); break;
  case "invitado": console.log("Acceso restringido"); break;
}

// 5. Número específico
let numero2 = 20;
switch(numero2) {
  case 10: console.log("Es 10"); break;
  case 20: console.log("Es 20"); break;
  case 30: console.log("Es 30"); break;
  default: console.log("Número diferente");
}

// 6. Categorías
let categoria = "ropa";
switch(categoria) {
  case "ropa": console.log("Sección de ropa"); break;
  case "calzado": console.log("Sección de calzado"); break;
  case "electrónica": console.log("Sección de electrónica"); break;
}

// 7. Vocal o consonante
let letra = "a";
switch(letra) {
  case "a": case "e": case "i": case "o": case "u":
    console.log("Es vocal"); break;
  default: console.log("Es consonante");
}

// 8. Continente
let continente = 3;
switch(continente) {
  case 1: console.log("América"); break;
  case 2: console.log("Europa"); break;
  case 3: console.log("Asia"); break;
  case 4: console.log("África"); break;
  case 5: console.log("Oceanía"); break;
}

// 9. Semáforo
let colorSemaforo = "verde";
switch(colorSemaforo) {
  case "rojo": console.log("Detente"); break;
  case "amarillo": console.log("Precaución"); break;
  case "verde": console.log("Avanza"); break;
}

// 10. Clima
let clima = "lluvioso";
switch(clima) {
  case "soleado": console.log("Usa gafas de sol"); break;
  case "lluvioso": console.log("Lleva paraguas"); break;
  case "nublado": console.log("Podría llover, ve preparado"); break;
}