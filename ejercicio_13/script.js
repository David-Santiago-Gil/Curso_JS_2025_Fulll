// Ejercicio 13 - Manipulación de estilos y clases
const caja = document.createElement('div');
caja.id = 'miCaja';
caja.textContent = 'Caja';
caja.style.width = '200px';
caja.style.height = '80px';
caja.style.display = 'flex';
caja.style.alignItems = 'center';
caja.style.justifyContent = 'center';
caja.style.borderRadius = '10px';
caja.style.background = '#ff6b6b';
caja.style.color = 'white';
const btnToggle = document.createElement('button');
btnToggle.textContent = 'Alternar color';
const btnAum = document.createElement('button');
btnAum.textContent = 'Aumentar tamaño';
document.getElementById('app').appendChild(caja);
document.getElementById('app').appendChild(btnToggle);
document.getElementById('app').appendChild(btnAum);
btnToggle.addEventListener('click', () => {
  if (caja.style.background === 'rgb(255, 107, 107)' || caja.style.background === '#ff6b6b') {
    caja.style.background = '#6bff9e'; caja.style.color = '#042';
  } else {
    caja.style.background = '#ff6b6b'; caja.style.color = 'white';
  }
});
btnAum.addEventListener('click', () => {
  const w = parseInt(window.getComputedStyle(caja).width);
  caja.style.width = (w + 20) + 'px';
  caja.style.fontSize = (parseInt(window.getComputedStyle(caja).fontSize || 16) + 2) + 'px';
});
