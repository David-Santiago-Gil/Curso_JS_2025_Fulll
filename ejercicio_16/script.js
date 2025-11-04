// Ejercicio 16 - Fechas: calcular edad y formatear
const cont16 = document.createElement('div');
cont16.innerHTML = `
  <input id="fecha" placeholder="YYYY-MM-DD" />
  <button id="calcular">Calcular edad</button>
  <pre id="salida"></pre>
`;
document.getElementById('app').appendChild(cont16);
function calcularEdad(fechaNacimiento) {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  if (isNaN(nacimiento)) throw new Error('Fecha inválida');
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mesDiff = hoy.getMonth() - nacimiento.getMonth();
  if (mesDiff < 0 || (mesDiff === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
  return edad;
}
document.getElementById('calcular').addEventListener('click', () => {
  try {
    const val = document.getElementById('fecha').value.trim();
    const edad = calcularEdad(val);
    document.getElementById('salida').textContent = `Edad: ${edad} años`;
  } catch (e) {
    document.getElementById('salida').textContent = `Error: ${e.message}`;
  }
});
