// Ejercicio 38 - Mini proyecto: Conversor de texto a voz (Web Speech API)
// Nota: SpeechSynthesis está disponible en la mayoría de navegadores modernos.
const cont38 = document.createElement('div');
cont38.innerHTML = `
  <textarea id="tts" rows="4" cols="50">Hola desde JavaScript (texto a voz)</textarea><br/>
  <button id="speak">Hablar</button>
`;
document.getElementById('app').appendChild(cont38);
document.getElementById('speak').addEventListener('click', ()=>{
  const texto = document.getElementById('tts').value;
  if (!window.speechSynthesis) return alert('SpeechSynthesis no soportado');
  const utter = new SpeechSynthesisUtterance(texto);
  window.speechSynthesis.speak(utter);
});
