// Ejercicio 15 - LocalStorage / SessionStorage
const cont15 = document.createElement('div');
cont15.innerHTML = `
  <input id="clave" placeholder="clave" />
  <input id="valor" placeholder="valor" />
  <button id="guardar">Guardar</button>
  <button id="cargar">Cargar</button>
  <pre id="salida"></pre>
`;
document.getElementById('app').appendChild(cont15);
const clave = document.getElementById('clave');
const valor = document.getElementById('valor');
const guardar = document.getElementById('guardar');
const cargar = document.getElementById('cargar');
const salida15 = document.getElementById('salida');
guardar.addEventListener('click', () => {
  if (!clave.value) return alert('Escribe una clave');
  localStorage.setItem(clave.value, valor.value);
  salida15.textContent = `Guardado: ${clave.value} = ${valor.value}`;
});
cargar.addEventListener('click', () => {
  if (!clave.value) return alert('Escribe una clave');
  const v = localStorage.getItem(clave.value);
  salida15.textContent = v === null ? 'No existe esa clave' : `${clave.value} = ${v}`;
});
