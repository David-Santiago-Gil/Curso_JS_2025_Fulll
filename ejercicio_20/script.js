// Ejercicio 20 - Spread y Rest operators
const a = [1,2,3];
const b = [4,5,6];
const combinado = [...a, ...b]; // spread para combinar arrays
const copia = [...a];           // copia superficial
function sumarTodos(...nums) {  // rest recoge argumentos
  return nums.reduce((s,n)=>s+n, 0);
}
document.getElementById('app').textContent = `Combinado: ${combinado}\nCopia: ${copia}\nSumarTodos(1,2,3)= ${sumarTodos(1,2,3)}`;
