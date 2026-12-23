// Compteur du jeu : la part de papier détruit monte à mesure que l'on descend dans la page.
const gauge = document.querySelector('.gauge b');
function showPaper() {
  const travel = document.documentElement.scrollHeight - innerHeight;
  const shredded = travel > 0 ? Math.min(Math.max(scrollY / travel, 0), 1) : 0;
  gauge.textContent = `${(shredded * 100).toFixed(1).replace('.', ',')} %`;
}
addEventListener('scroll', showPaper, { passive: true });
addEventListener('resize', showPaper);
showPaper();

// Captures en grand.
const viewer = document.querySelector('dialog');
for (const shot of document.querySelectorAll('.shot')) {
  shot.addEventListener('click', () => {
    const small = shot.querySelector('img');
    const large = viewer.querySelector('img');
    large.src = small.src.replace('-960.webp', '.webp');
    large.alt = small.alt;
    viewer.showModal();
  });
}
viewer?.addEventListener('click', () => viewer.close());
