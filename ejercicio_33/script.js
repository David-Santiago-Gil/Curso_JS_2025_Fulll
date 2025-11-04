// Ejercicio 33 - Mini proyecto: Cronómetro simple (start/stop/reset)
const cont33 = document.createElement('div');
cont33.innerHTML = `
  <div id="display">00:00:00.00</div>
  <button id="start">Start</button>
  <button id="stop">Stop</button>
  <button id="reset">Reset</button>
`;
document.getElementById('app').appendChild(cont33);
let startTime = 0, elapsed = 0, timer = null;
const display = document.getElementById('display');
function format(ms) {
  const cs = Math.floor((ms % 1000) / 10);
  const s = Math.floor(ms/1000)%60;
  const m = Math.floor(ms/60000)%60;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}:${String(cs).padStart(2,'0')}`;
}
document.getElementById('start').addEventListener('click', ()=>{
  if (timer) return;
  startTime = Date.now() - elapsed;
  timer = setInterval(()=>{
    elapsed = Date.now() - startTime;
    display.textContent = format(elapsed);
  }, 10);
});
document.getElementById('stop').addEventListener('click', ()=>{ clearInterval(timer); timer = null; });
document.getElementById('reset').addEventListener('click', ()=>{ clearInterval(timer); timer = null; elapsed = 0; display.textContent = '00:00:00.00'; });
