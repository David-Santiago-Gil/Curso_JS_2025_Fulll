// Ejercicio 17 - Manejo de errores con try/catch
const cont17 = document.createElement('div');
cont17.innerHTML = `
  <textarea id="json" rows="6" cols="50">{"nombre":"Ana","edad":28}</textarea><br/>
  <button id="parsear">Parsear JSON</button>
  <pre id="salida"></pre>
`;
document.getElementById('app').appendChild(cont17);
document.getElementById('parsear').addEventListener('click', () => {
  try {
    const texto = document.getElementById('json').value;
    const obj = JSON.parse(texto); // puede lanzar excepción
    document.getElementById('salida').textContent = 'Objeto parseado:\n' + JSON.stringify(obj, null, 2);
  } catch (e) {
    document.getElementById('salida').textContent = 'Error al parsear JSON: ' + e.message;
  }
});
