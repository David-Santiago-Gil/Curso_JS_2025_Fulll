// Ejercicio 9 - Arrays
const frutas = ['Manzana','Banana','Pera'];
frutas.push('Naranja');       // agrega elemento al final
frutas.splice(1,1);          // elimina 1 elemento en índice 1
const out = `Frutas: ${frutas.join(', ')}\nTotal: ${frutas.length}`;
document.getElementById('app').textContent = out;
console.log(out);
