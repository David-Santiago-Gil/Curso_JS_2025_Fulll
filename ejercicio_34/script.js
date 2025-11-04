// Ejercicio 34 - Mini proyecto: Galería con lazy-loading (simulada)
// Mostramos imágenes con data-src y carga simulada al hacer scroll.
const cont34 = document.createElement('div');
cont34.innerHTML = `<p>Galería (usa imágenes placeholder)</p><div id="gal" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"></div>`;
document.getElementById('app').appendChild(cont34);
const gal = document.getElementById('gal');
for (let i=1;i<=9;i++) {
  const img = document.createElement('img');
  img.setAttribute('data-src', `https://picsum.photos/seed/${i}/300/200`);
  img.alt = 'imagen '+i;
  img.style.width = '100%';
  img.style.height = 'auto';
  img.classList.add('lazy');
  gal.appendChild(img);
}
// IntersectionObserver para lazy load
const obs = new IntersectionObserver((entries, observer)=>{
  entries.forEach(entry=>{
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      observer.unobserve(img);
    }
  });
}, { root: null, rootMargin: '0px', threshold: 0.1 });
document.querySelectorAll('img.lazy').forEach(img=>obs.observe(img));
