// Ejercicio 24 - Timers: setTimeout / setInterval con control
const out = document.getElementById('app');
out.textContent = 'Inicio contador...';
let counter = 0;
const interval = setInterval(()=>{
  counter++;
  out.textContent += '\nTick: ' + counter;
  if (counter >= 5) {
    clearInterval(interval);
    out.textContent += '\nContador finalizado.';
  }
}, 700);
