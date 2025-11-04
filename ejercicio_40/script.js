// Ejercicio 40 - Mini proyecto: Chat local (simulado) — interfaz y almacenamiento
// Simulamos un chat local guardando mensajes en localStorage (sin servidor)
const root40 = document.createElement('div');
root40.innerHTML = `
  <div id="messages" style="height:200px;overflow:auto;border:1px solid #ccc;padding:6px"></div>
  <input id="msg" placeholder="Escribe mensaje" />
  <button id="send">Enviar</button>
`;
document.getElementById('app').appendChild(root40);
const messages = document.getElementById('messages');
const input40 = document.getElementById('msg');
const send = document.getElementById('send');
function loadMsgs() {
  messages.innerHTML = '';
  const list = JSON.parse(localStorage.getItem('chat_msgs') || '[]');
  list.forEach(m=> {
    const p = document.createElement('div');
    p.textContent = `[${new Date(m.t).toLocaleTimeString()}] ${m.text}`;
    messages.appendChild(p);
  });
  messages.scrollTop = messages.scrollHeight;
}
send.addEventListener('click', ()=>{
  const text = input40.value.trim();
  if (!text) return;
  const list = JSON.parse(localStorage.getItem('chat_msgs') || '[]');
  list.push({ t: Date.now(), text });
  localStorage.setItem('chat_msgs', JSON.stringify(list));
  input40.value = '';
  loadMsgs();
});
loadMsgs();
