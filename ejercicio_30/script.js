// Ejercicio 30 - Generators: funciones que pausan
function* contador(limite) {
  let i = 1;
  while (i <= limite) {
    yield i++;
  }
}
const gen = contador(5);
let out = [];
out.push(JSON.stringify(gen.next()));
out.push(JSON.stringify(gen.next()));
out.push(JSON.stringify(gen.next()));
out.push(JSON.stringify(gen.next()));
out.push(JSON.stringify(gen.next()));
out.push(JSON.stringify(gen.next())); // ya terminado
document.getElementById('app').textContent = out.join('\n');
