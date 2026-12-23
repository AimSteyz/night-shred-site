// Compteur du jeu : le papier baisse à mesure que l'on descend dans la page.
const TOTAL_KG = 4200;
const gauge = document.querySelector('.gauge b');
function showPaper() {
  const travel = document.documentElement.scrollHeight - innerHeight;
  const left = travel > 0 ? 1 - Math.min(Math.max(scrollY / travel, 0), 1) : 1;
  gauge.textContent = `${Math.round(TOTAL_KG * left).toLocaleString('fr-FR')} kg`;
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
