// Ejercicio 7 - Bucles
let lines = ['Bucle for:'];
for (let i=1;i<=5;i++) {
  lines.push('Iteración ' + i);
}
lines.push('\nBucle while:');
let j = 0;
while (j < 3) {
  lines.push('Vuelta ' + j);
  j++;
}
document.getElementById('app').textContent = lines.join('\n');
console.log(lines.join('\n'));
