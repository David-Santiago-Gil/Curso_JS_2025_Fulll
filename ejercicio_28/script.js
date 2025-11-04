// Ejercicio 28 - RegEx: validación y extracción
const texto = 'Correo: juan@ejemplo.com - Tel: 123-456-7890';
const regexEmail = /[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const email = texto.match(regexEmail);
const regexTel = /\d{3}-\d{3}-\d{4}/;
const tel = texto.match(regexTel);
document.getElementById('app').textContent = `Email extraído: ${email ? email[0] : 'no encontrado'}\nTeléfono: ${tel ? tel[0] : 'no encontrado'}`;
