(() => {
  const video = document.getElementById('video');
  const pause = document.getElementById('pause');
  const libelle = () => { pause.textContent = video.paused ? 'Lire la vidéo' : 'Pause'; };
  video.addEventListener('play', libelle);
  video.addEventListener('pause', libelle);
  pause.addEventListener('click', () => { if (video.paused) video.play(); else video.pause(); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(libelle);
  libelle();

  const vues = [...document.querySelectorAll('#vues img')];
  const etapes = [...document.querySelectorAll('#etapes button')];
  let minuterie = 0;
  const montrer = (n) => {
    vues.forEach((v, i) => v.classList.toggle('active', i === n));
    etapes.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
  };
  etapes.forEach((b, i) => b.addEventListener('click', () => { clearInterval(minuterie); montrer(i); }));

  // Le chantier se déroule une seule fois quand on arrive dessus, puis reste sur la terrasse finie.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const veille = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      veille.disconnect();
      let n = 0;
      minuterie = setInterval(() => { montrer(++n); if (n === 2) clearInterval(minuterie); }, 2600);
    }, { threshold: 0.6 });
    veille.observe(document.getElementById('vues'));
  }

  const form = document.getElementById('formulaire');
  const retour = form.querySelector('.retour');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!form.nom.value.trim() || !form.tel.value.trim()) {
      retour.textContent = 'Indiquez votre nom et votre téléphone pour être rappelé.';
      return;
    }
    retour.textContent = "C'est un aperçu : sur le vrai site, la demande arrivera directement chez Toptec.";
    form.reset();
  });
})();
