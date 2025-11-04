// Ejercicio 10 - Objetos (POJOs)
const persona = { nombre: 'Ana', edad: 30, profesion: 'Diseñadora' };
persona.ciudad = 'Medellín'; // agregar nueva propiedad
const info = `Nombre: ${persona.nombre}\nEdad: ${persona.edad}\nProfesión: ${persona.profesion}\nCiudad: ${persona.ciudad}`;
document.getElementById('app').textContent = info;
console.log(info);
