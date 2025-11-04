// Ejercicio 12 - Eventos de teclado y atajos
const container12 = document.createElement('div');
container12.innerHTML = `
  <input id="campo" placeholder="Escribe aquí (foco)"/>
  <p>Presiona Ctrl+K para limpiar el campo.</p>
  <pre id="log"></pre>
`;
document.getElementById('app').appendChild(container12);
const campo = document.getElementById('campo');
const log = document.getElementById('log');
campo.addEventListener('keydown', e => {
  log.textContent = `Tecla: ${e.key} (code: ${e.code})`;
});
window.addEventListener('keydown', e => {
  if (e.ctrlKey && (e.key === 'k' || e.key === 'K')) {
    e.preventDefault();
    campo.value = '';
    log.textContent = 'Campo limpiado con Ctrl+K';
  }
});
