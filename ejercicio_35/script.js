// Ejercicio 35 - Mini proyecto: Geolocalización (demo)
// Pide permiso al usuario y muestra lat/lon. No funciona en HTTP (usar localhost/HTTPS).
const cont35 = document.createElement('div');
cont35.innerHTML = `<button id="loc">Obtener mi ubicación</button><pre id="out"></pre>`;
document.getElementById('app').appendChild(cont35);
document.getElementById('loc').addEventListener('click', ()=>{
  const out = document.getElementById('out');
  if (!navigator.geolocation) return out.textContent = 'Geolocalización no soportada';
  navigator.geolocation.getCurrentPosition(pos => {
    out.textContent = JSON.stringify({ lat: pos.coords.latitude, lon: pos.coords.longitude, accuracy: pos.coords.accuracy }, null, 2);
  }, err => out.textContent = 'Error: ' + err.message);
});
