// Ejercicio 22 - Async/Await (mejor legibilidad)
function esperar(ms) {
  return new Promise(resolve => setTimeout(()=>resolve(ms), ms));
}
(async function main() {
  try {
    const app = document.getElementById('app');
    app.textContent = 'Comenzando tareas...';
    const a = await esperar(500); // espera 500ms sin bloquear UI
    app.textContent += '\nEsperé ' + a + ' ms';
    const b = await esperar(300);
    app.textContent += '\nEsperé ' + b + ' ms más';
    app.textContent += '\nTareas completadas';
  } catch (e) {
    document.getElementById('app').textContent = 'Error: ' + e.message;
  }
})();
