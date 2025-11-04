// Ejercicio 29 - Map y Set (estructuras avanzadas)
const usuarios = new Map();
usuarios.set(1, { nombre: 'Ana' });
usuarios.set(2, { nombre: 'Carlos' });
const colores = new Set(['rojo','azul','verde','rojo']);
const texto = [
  'Map size: ' + usuarios.size,
  'Usuario 1: ' + JSON.stringify(usuarios.get(1)),
  'Set (únicos): ' + JSON.stringify([...colores])
].join('\n');
document.getElementById('app').textContent = texto;
