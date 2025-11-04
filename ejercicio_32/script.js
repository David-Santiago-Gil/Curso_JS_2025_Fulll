// Ejercicio 32 - Mini proyecto: Todo simple con localStorage
// Guardar, listar y borrar tareas en localStorage.
const root = document.createElement('div');
root.innerHTML = `
  <input id="tarea" placeholder="Nueva tarea" /><button id="add">Agregar</button>
  <ul id="lista"></ul>
`;
document.getElementById('app').appendChild(root);
const tareaInput = document.getElementById('tarea');
const addBtn = document.getElementById('add');
const lista = document.getElementById('lista');
function cargar() {
  lista.innerHTML = '';
  const tareas = JSON.parse(localStorage.getItem('tareas') || '[]');
  tareas.forEach((t, i) => {
    const li = document.createElement('li');
    li.textContent = t + ' ';
    const btn = document.createElement('button');
    btn.textContent = 'Eliminar';
    btn.addEventListener('click', ()=>{
      tareas.splice(i,1);
      localStorage.setItem('tareas', JSON.stringify(tareas));
      cargar();
    });
    li.appendChild(btn);
    lista.appendChild(li);
  });
}
addBtn.addEventListener('click', ()=>{
  const val = tareaInput.value.trim();
  if (!val) return;
  const tareas = JSON.parse(localStorage.getItem('tareas') || '[]');
  tareas.push(val);
  localStorage.setItem('tareas', JSON.stringify(tareas));
  tareaInput.value = '';
  cargar();
});
cargar();
