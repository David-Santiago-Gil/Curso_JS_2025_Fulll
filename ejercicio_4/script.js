// Ejercicio 4 - Operadores matemáticos
let a = 10, b = 3;
let resultado = `a + b = ${a + b}\na - b = ${a - b}\na * b = ${a * b}\na / b = ${a / b}\na % b = ${a % b}`;
let contador = 5;
contador++;
resultado += `\ncontador++ = ${contador}`;
document.getElementById('app').textContent = resultado;
console.log(resultado);
