// Ejercicio 18 - Arrow functions y métodos de array
const nums = [1,2,3,4,5,6,7,8,9,10];
const pares = nums.filter(n => n % 2 === 0);    // filter devuelve sub-array
const dobles = nums.map(n => n * 2);            // map transforma cada elemento
const suma = nums.reduce((acc, n) => acc + n, 0); // reduce acumula
document.getElementById('app').textContent = `Números: ${nums}\nPares: ${pares}\nDobles: ${dobles}\nSuma: ${suma}`;
