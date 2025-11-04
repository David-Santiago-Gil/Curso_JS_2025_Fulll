// Ejercicio 36 - Mini proyecto: Canvas dibujo simple
const cont36 = document.createElement('div');
cont36.innerHTML = `<canvas id="c" width="500" height="300" style="border:1px solid #ccc"></canvas><p>Arrastra el mouse para dibujar.</p>`;
document.getElementById('app').appendChild(cont36);
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
let drawing = false;
canvas.addEventListener('mousedown', e=>{ drawing = true; ctx.beginPath(); ctx.moveTo(e.offsetX, e.offsetY); });
canvas.addEventListener('mousemove', e=>{ if (!drawing) return; ctx.lineTo(e.offsetX, e.offsetY); ctx.stroke(); });
canvas.addEventListener('mouseup', ()=>{ drawing = false; });
canvas.addEventListener('mouseleave', ()=>{ drawing = false; });
