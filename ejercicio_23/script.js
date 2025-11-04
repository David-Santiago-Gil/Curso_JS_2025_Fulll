// Ejercicio 23 - Fetch API (GET) - ejemplo con jsonplaceholder
// NOTA: requiere conexión; puede fallar por CORS si no corres en un servidor local.
async function fetchUsuarios() {
  const out = document.getElementById('app');
  out.textContent = 'Obteniendo usuarios...';
  try {
    const resp = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();
    // Mostrar solo nombres para no saturar
    out.textContent = 'Usuarios:\n' + data.map(u => u.name).join('\n');
  } catch (e) {
    out.textContent = 'Error fetch: ' + e.message;
  }
}
fetchUsuarios();
