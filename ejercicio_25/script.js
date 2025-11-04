// Ejercicio 25 - Manejo de JSON y almacenamiento simulado (POST mock)
// Simulamos crear un 'post' usando fetch a jsonplaceholder
async function crearPost(titulo, body) {
  try {
    const resp = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: titulo, body, userId: 1 })
    });
    const data = await resp.json();
    document.getElementById('app').textContent = 'Post creado (simulado):\n' + JSON.stringify(data, null, 2);
  } catch (e) {
    document.getElementById('app').textContent = 'Error: ' + e.message;
  }
}
// Llamada ejemplo (nota: es simulada por jsonplaceholder)
crearPost('Mi título', 'Contenido de ejemplo');
