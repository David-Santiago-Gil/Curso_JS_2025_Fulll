// Ejercicio 37 - Mini proyecto: Drag & Drop lista simple
const cont37 = document.createElement('div');
cont37.innerHTML = `<ul id="dlist"><li draggable="true">Item 1</li><li draggable="true">Item 2</li><li draggable="true">Item 3</li></ul><p>Arrastra para reordenar</p>`;
document.getElementById('app').appendChild(cont37);
let dragSrc = null;
document.querySelectorAll('#dlist li').forEach(li=>{
  li.addEventListener('dragstart', e => { dragSrc = li; li.style.opacity = 0.4; });
  li.addEventListener('dragend', e => { li.style.opacity = ''; });
  li.addEventListener('dragover', e => { e.preventDefault(); });
  li.addEventListener('drop', e => {
    e.preventDefault();
    if (dragSrc !== li) {
      const parent = li.parentNode;
      parent.insertBefore(dragSrc, li);
    }
  });
});
