// Ejercicio 14 - Validación de formularios (más robusta)
const form = document.createElement('form');
form.id = 'form';
form.innerHTML = `
  <input id="nombre" placeholder="Nombre" required /><br/>
  <input id="email" placeholder="Email" type="email" required /><br/>
  <input id="password" placeholder="Contraseña" type="password" required /><br/>
  <button type="submit">Enviar</button>
`;
const mensajes = document.createElement('div');
document.getElementById('app').appendChild(form);
document.getElementById('app').appendChild(mensajes);
function validarEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
form.addEventListener('submit', e => {
  e.preventDefault();
  mensajes.innerHTML = '';
  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errores = [];
  if (nombre.length < 2) errores.push('Nombre debe tener al menos 2 caracteres');
  if (!validarEmail(email)) errores.push('Email inválido');
  if (password.length < 6) errores.push('Contraseña debe tener al menos 6 caracteres');
  if (errores.length) {
    mensajes.innerHTML = '<p style="color:red">' + errores.join('<br/>') + '</p>';
  } else {
    mensajes.innerHTML = '<p style="color:green">¡Formulario válido! (simulado)</p>';
  }
});
