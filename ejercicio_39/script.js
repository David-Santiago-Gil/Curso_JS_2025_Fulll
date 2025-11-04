// Ejercicio 39 - Mini proyecto: Clima (ejemplo) usando Fetch
// Nota: requiere API key real y HTTPS. Aquí mostramos cómo integrarlo.
// Reemplaza YOUR_API_KEY por tu clave de OpenWeather u otro servicio.
const cont39 = document.createElement('div');
cont39.innerHTML = `
  <input id="city" placeholder="Ciudad (ej: Bogotá)" />
  <button id="get">Obtener clima (demo)</button>
  <pre id="out"></pre>
`;
document.getElementById('app').appendChild(cont39);
document.getElementById('get').addEventListener('click', async ()=>{
  const city = document.getElementById('city').value.trim();
  const out = document.getElementById('out');
  if (!city) return out.textContent = 'Escribe ciudad';
  out.textContent = 'Obteniendo clima (requiere API key)...';
  const apiKey = 'YOUR_API_KEY'; // reemplaza por tu clave
  try {
    const resp = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`);
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();
    out.textContent = JSON.stringify(data, null, 2);
  } catch (e) {
    out.textContent = 'Error (ver consola): ' + e.message;
    console.error(e);
  }
});
