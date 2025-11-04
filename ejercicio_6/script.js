// Ejercicio 6 - Condicionales (if / else)
const edad = 20;
let mensaje = '';
if (edad >= 18) {
  mensaje = 'Eres mayor de edad';
} else {
  mensaje = 'Eres menor de edad';
}
document.getElementById('app').textContent = mensaje;
console.log(mensaje);
