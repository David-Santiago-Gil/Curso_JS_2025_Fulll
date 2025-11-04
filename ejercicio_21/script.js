// Ejercicio 21 - Promesas básicas
// Creamos una promesa que simula una tarea asincrónica (esperar ms)
function esperar(ms) {
  return new Promise((resolve, reject) => {
    if (ms < 0) return reject(new Error('ms no puede ser negativo'));
    setTimeout(() => resolve(`Esperé ${ms}ms`), ms);
  });
}
// Usamos .then/.catch
esperar(800)
  .then(msg => {
    document.getElementById('app').textContent = msg + '\n(Usando promesas con .then)';
    return esperar(400);
  })
  .then(msg => {
    document.getElementById('app').textContent += '\n' + msg;
  })
  .catch(err => {
    document.getElementById('app').textContent = 'Error: ' + err.message;
  });
