// Ejercicio 11 - DOM: crear y modificar elementos
// Creamos una lista dinámica con botones para editar y borrar
const container = document.createElement('div');
container.innerHTML = `
  <h2>Lista dinámica</h2>
  <ul id="miLista"></ul>
  <input id="nuevoItem" placeholder="Texto del nuevo item" />
  <button id="btnAgregar">Agregar</button>
`;
document.getElementById('app').appendChild(container);
const ul = document.getElementById('miLista');
const input = document.getElementById('nuevoItem');
const btnAgregar = document.getElementById('btnAgregar');
function crearItem(texto) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = texto;
  span.style.marginRight = '8px';
  const editar = document.createElement('button');
  editar.textContent = 'Editar';
  editar.style.marginRight = '6px';
  editar.addEventListener('click', () => {
    const nuevo = prompt('Editar item:', span.textContent);
    if (nuevo !== null) span.textContent = nuevo;
  });
  const borrar = document.createElement('button');
  borrar.textContent = 'Borrar';
  borrar.addEventListener('click', () => ul.removeChild(li));
  li.appendChild(span);
  li.appendChild(editar);
  li.appendChild(borrar);
  return li;
}
// items iniciales
['Elemento A','Elemento B','Elemento C'].forEach(t => ul.appendChild(crearItem(t)));
btnAgregar.addEventListener('click', () => {
  const t = input.value.trim();
  if (!t) { alert('Escribe algo'); return; }
  ul.appendChild(crearItem(t)); input.value = '';
});
