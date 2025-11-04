// Ejercicio 2 - Variables (let, const, var)
// Comentarios explicativos en cada línea.
let edad = 25;              // 'let' declara una variable que puede cambiar
const nombre = "Juan";      // 'const' declara una constante (no se reasigna)
var ciudad = "Bogotá";      // 'var' es la forma antigua (evitar en código nuevo)
edad = 26;                  // reasignación válida para 'let'
document.getElementById('app').textContent = `Nombre: ${nombre} - Edad: ${edad} - Ciudad: ${ciudad}`;
console.log("Ej2:", nombre, edad, ciudad);
