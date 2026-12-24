// Compteur du jeu : la part de papier détruit monte à mesure que l'on descend dans la page.
const gauge = document.querySelector('.gauge b');
function showPaper() {
  const travel = document.documentElement.scrollHeight - innerHeight;
  const shredded = travel > 0 ? Math.min(Math.max(scrollY / travel, 0), 1) : 0;
  gauge.textContent = shredded.toLocaleString(document.documentElement.lang, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
addEventListener('scroll', showPaper, { passive: true });
addEventListener('resize', showPaper);
showPaper();

// Changer de langue garde la section en cours : les deux versions ont les mêmes ancres.
for (const link of document.querySelectorAll('.lang a')) {
  link.addEventListener('click', () => {
    const passed = [...document.querySelectorAll('main [id]')].filter((part) => part.getBoundingClientRect().top < innerHeight / 2);
    link.hash = passed.at(-1)?.id ?? '';
  });
}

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
