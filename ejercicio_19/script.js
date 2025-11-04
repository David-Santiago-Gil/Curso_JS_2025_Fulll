// Ejercicio 19 - Destructuring y template literals
const usuario = { nombre: 'Carlos', edad: 35, ciudad: 'Cali' };
const { nombre, edad, ciudad } = usuario; // destructuring
document.getElementById('app').textContent = `Nombre: ${nombre}\nEdad: ${edad}\nCiudad: ${ciudad}`;
