// Ejercicio 31 - Mini proyecto: Conversor simple (sin API)
// Convierte entre metros y pies. Interfaz simple con input y select.
const cont = document.createElement('div');
cont.innerHTML = `
  <input id="valor" placeholder="Cantidad" />
  <select id="unidad"><option value="m">metros → pies</option><option value="ft">pies → metros</option></select>
  <button id="convertir">Convertir</button>
  <pre id="res"></pre>
`;
document.getElementById('app').appendChild(cont);
document.getElementById('convertir').addEventListener('click', () => {
  const val = parseFloat(document.getElementById('valor').value);
  const unidad = document.getElementById('unidad').value;
  if (isNaN(val)) return document.getElementById('res').textContent = 'Ingresa un número válido';
  if (unidad === 'm') {
    // 1 metro = 3.28084 pies
    document.getElementById('res').textContent = `${val} metros = ${(val * 3.28084).toFixed(4)} pies`;
  } else {
    document.getElementById('res').textContent = `${val} pies = ${(val / 3.28084).toFixed(4)} metros`;
  }
});
