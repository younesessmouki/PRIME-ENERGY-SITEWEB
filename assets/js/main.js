{
  // feature cards: on-site touch screen (IHM), then the three web app pages
  const cards = [
    { cls: 'c0', t1: 'IHM tactile', t2: 'sur site', img: 'ihm-mesures.webp', panel: true,
      alt: 'Écran MESURES de l’IHM PRIME ENERGY : tensions, courants, puissances, cos φ, fréquence et état de la liaison avec la centrale DIRIS',
      p: "L'écran tactile installé sur votre site se lit sans ordinateur. Quatre menus suffisent : MESURES pour les valeurs instantanées de la centrale DIRIS, ÉNERGIE pour le bilan du jour, du mois et de l'année, FACTURATION pour l'estimation du mois et PARAMÈTRES pour vos tarifs et votre contrat MT.",
      li: ['Tensions U12, U23, U31 et courants I1, I2, I3', 'Puissances active, réactive et apparente, cos φ et fréquence', 'Consommation du jour et du mois par poste : HN, HP, HC', 'Estimation HT et TTC du mois, à côté du mois précédent', 'Voyant de liaison avec la centrale DIRIS'] },
    { cls: 'c1', t1: 'Tableau de bord', t2: 'en temps réel', img: 'app-tableau-de-bord.webp',
      alt: 'Tableau de bord de l’application web : énergie et coût du jour et du mois, consommations journalière et mensuelle, répartition tarifaire, puissance et contrat, mesures instantanées',
      p: "Dans l'application web, la page Accueil résume votre site : énergie et coût du jour et du mois, consommation jour par jour et mois par mois, répartition entre heures normales, creuses et de pointe. Un encadré rappelle la puissance souscrite, le maximum enregistré et le cos φ moyen.",
      li: ['Énergie et coût du jour et du mois, en kWh et en DH HT', 'Consommation journalière du mois et mensuelle de l’année', 'Répartition HN, HC et HP du mois, en kWh, en DH HT et en %', 'Puissance souscrite, maximum enregistré et cos φ moyen', 'Mesures instantanées, alerte cos φ sous 0,85 et index d’énergie'] },
    { cls: 'c2', t1: 'Rapports', t2: 'jour, mois, année', img: 'app-rapports.webp',
      alt: 'Page Rapports de l’application web : énergie consommée, pointe de puissance, cos φ moyen, coût par poste tarifaire et courbes de la journée',
      p: "Choisissez une journée, un mois ou une année. Vous obtenez l'énergie consommée, la pointe de puissance avec son heure, le cos φ moyen et le coût de l'énergie pour chaque poste tarifaire. Les graphiques montrent les heures où vous consommez le plus, et le bouton « Générer rapport PDF » prépare un bilan prêt à transmettre.",
      li: ['Analyse horaire, journalière ou mensuelle', 'Pointe de puissance avec son heure', 'Consommation et coût par poste : pointe, normales, creuses', 'Courbes de puissance moyenne et maximale', 'Rapport PDF journalier, mensuel ou annuel'] },
    { cls: 'c3', t1: 'Estimation', t2: 'de la facture MT', img: 'app-facturation.webp', doc: 'estimation-facture-mt.svg',
      alt: 'Page Facturation de l’application web : énergie HT, redevances, TVA, sous-total TTC et détail par poste tarifaire',
      docAlt: 'Exemple d’estimation de facturation MT en PDF, document non contractuel',
      p: "La page Facturation estime votre facture moyenne tension sans attendre celle du fournisseur : énergie valorisée par poste, redevance de puissance, entretien et location du compteur, puis TVA. Un clic sur « Imprimer » et l'estimation sort en PDF. Elle reste indicative : seule la facture du fournisseur fait foi.",
      li: ['Mois en cours ou mois passé, au choix', 'Énergie HT par poste : HN, HC et HP', 'Redevances : puissance souscrite, entretien et location du compteur', 'Sous-total HT, TVA et sous-total TTC', 'Tarifs et contrat MT modifiables dans la page Paramètres'] }
  ];
  const steps = [
    { n: '1', h: 'Centrale de mesure', sub: 'Socomec DIRIS A40', img: 'how-compteur.webp', product: true,
      alt: 'Centrale de mesure Socomec DIRIS A40',
      p: "Installée dans votre tableau, elle mesure en continu tensions, courants, puissances, cos φ et énergie, et les transmet à l'automate en Modbus RTU (RS485)." },
    { n: '2', h: 'Automate', sub: 'Siemens S7-1200', img: 'how-automate.webp', product: true,
      alt: 'Automate Siemens S7-1200 sur rail DIN',
      p: "Il lit la centrale en continu, enregistre l'historique dans sa mémoire et calcule la consommation et le coût de chaque poste horaire." },
    { n: '3', h: 'IHM et application web', sub: 'PRIME ENERGY', img: 'ihm-energie.webp', product: true,
      alt: 'Écran ÉNERGIE de l’IHM PRIME ENERGY : consommation par poste horaire du jour et du mois, et consommation mensuelle de l’année',
      p: "Sur place, l'écran tactile affiche les mesures et le bilan. Depuis un ordinateur du réseau du site, l'application web ajoute l'historique, les rapports PDF et l'estimation de la facture." }
  ];
  const who = [
    { cls: 'a', img: 'pourqui-industrie.webp', alt: 'Atelier industriel automatisé avec armoires électriques, robots et ligne de convoyage',
      t1: 'Industrie', t2: '& usines', p: "Suivez la puissance appelée, le cos φ et la part des heures de pointe, et chiffrez votre facture du mois avant de la recevoir." },
    { cls: 'b', img: 'pourqui-immeuble.webp', alt: 'Hôpital moderne à plusieurs ailes',
      t1: 'Hôpitaux', t2: '& bâtiments publics', p: "Des bâtiments qui consomment jour et nuit : suivez la consommation par poste horaire, gardez l'historique de chaque mois et comparez l'estimation à la facture du fournisseur." },
    { cls: 'c', img: 'pourqui-station.webp', alt: 'Station de pompage avec groupes motopompes et armoire de commande équipée d’une centrale de mesure',
      t1: 'Stations', t2: '& sites techniques', p: "Stations de pompage ou de traitement : contrôlez sur place, sur l'écran tactile, la puissance, le cos φ et la consommation du jour, et gardez un rapport de chaque mois." }
  ];
  const I = 'assets/img/';
  const DIM = {"app-facturation.webp":[1600,1004],"app-rapports.webp":[1600,1000],"app-tableau-de-bord.webp":[1600,1000],"how-automate.webp":[900,830],"how-compteur.webp":[546,562],"ihm-energie.webp":[1600,938],"ihm-mesures.webp":[1600,938],"pourqui-immeuble.webp":[820,579],"pourqui-industrie.webp":[1000,753],"pourqui-station.webp":[1000,800],"estimation-facture-mt.svg":[620,877]};
  const wh = f => DIM[f] ? ` width="${DIM[f][0]}" height="${DIM[f][1]}" decoding="async"` : '';

  document.getElementById('stackList').innerHTML = cards.map((c, i) => `
    <article class="card rv-diag ${c.cls}" style="--i:${i}">
      <div class="card-body">
        <h3><span class="thin">${c.t1}</span>${c.t2}</h3>
        <p>${c.p}</p>
        <ul>${c.li.map(x => `<li>${x}</li>`).join('')}</ul>
        <a class="pill pill-line" href="#contact">Voir une démo</a>
      </div>
      <div class="card-img"><figure class="screen${c.panel ? ' panel' : ''}">${c.panel ? '' : '<div class="bar"><i></i><i></i><i></i></div>'}<img class="zoomable" src="${I + c.img}"${wh(c.img)} alt="${c.alt}" loading="lazy"></figure>${c.doc ? `<img class="doc zoomable" src="${I + c.doc}"${wh(c.doc)} alt="${c.docAlt}" loading="lazy">` : ''}<button class="zoom-btn" type="button" data-src="${I + c.img}"${wh(c.img)} data-alt="${c.alt}"><span class="zb-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="zb-t">Voir l'image</span></button></div>
    </article>`).join('');

  // "Comment ça marche": animated schema (media row with data links, text row below)
  const media = s => s.app
    ? `<div class="flow-media app"><div class="bar"><i></i><i></i><i></i></div><img src="${I + s.img}"${wh(s.img)} alt="${s.alt}" loading="lazy"></div>`
    : `<div class="flow-media${s.product ? ' product' : ''}"><img src="${I + s.img}"${wh(s.img)} alt="${s.alt}" loading="lazy"></div>`;
  const link = k => `<div class="flow-link l${k}" aria-hidden="true"><span class="track"></span><i></i><i></i><i></i></div>`;
  document.getElementById('steps').innerHTML =
    steps.map((s, i) => `<div class="flow-m m${i + 1}">${media(s)}<span class="flow-glow"></span></div>${i < 2 ? link(i + 1) : ''}`).join('') +
    steps.map((s, i) => `<div class="flow-t t${i + 1}"><span class="dot">${s.n}</span><h3>${s.h}</h3><span class="sub">${s.sub}</span><p>${s.p}</p></div>`).join('');

  document.getElementById('whoList').innerHTML = who.map(w => `
    <div class="wrap row ${w.cls}">
      <div class="row-blk"></div>
      <figure class="row-img rv-img"><img src="${I + w.img}"${wh(w.img)} alt="${w.alt}" loading="lazy"></figure>
      <div class="row-text">
        <h3 class="lines"><span class="l"><span class="thin">${w.t1}</span></span><span class="l"><span class="accent">${w.t2}</span></span></h3>
        <p class="rv">${w.p}</p>
        <a class="pill pill-line rv" href="#contact">Parlons de votre site</a>
      </div>
    </div>`).join('');

  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // loader -> hero expanding reveal
  const start = () => { body.classList.add('ready'); body.classList.remove('loading'); };
  if (reduce) start();
  else (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(start, Math.max(0, 650 - performance.now())));
  setTimeout(start, 1800);

  // reveal on scroll, replayed both ways: an element plays when it enters the screen
  // and resets only once it is fully off screen (clip-path hides the box, so we measure position ourselves)
  const revealEls = [...document.querySelectorAll('.rv, .rv-img, .rv-diag, .rv-flow, .rv-sch, .lines')].filter(el => !el.closest('.hero'));
  const reveal = () => {
    const h = innerHeight;
    revealEls.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < h * .9) el.classList.add('in'); // also marks sections skipped by a menu jump, so nothing animates on the way back up
      // once shown, an element stays shown until the page is reloaded
    });
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { reveal(); tick = false; }); } }, { passive: true });
  addEventListener('resize', reveal);
  reveal();
  // hero elements reveal with the loader
  const heroIn = () => document.querySelectorAll('.hero .rv, .hero .lines').forEach(el => el.classList.add('in'));
  const mo = new MutationObserver(() => { if (body.classList.contains('ready')) { heroIn(); mo.disconnect(); } });
  mo.observe(body, { attributes: true, attributeFilter: ['class'] });
  if (body.classList.contains('ready')) heroIn();

  // header shrink
  const top = document.querySelector('.top');
  const onScroll = () => {
    top.classList.toggle('scrolled', scrollY > 10);
    top.classList.toggle('away', scrollY > 10 && !body.classList.contains('menu'));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // drawer
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const setMenu = open => {
    body.classList.toggle('menu', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    drawer.setAttribute('aria-hidden', !open);
    body.style.overflow = open ? 'hidden' : '';
    if (open) drawer.querySelector('a').focus({ preventScroll: true });
  };
  burger.addEventListener('click', () => setMenu(!body.classList.contains('menu')));
  document.getElementById('drawerClose').addEventListener('click', () => { setMenu(false); burger.focus(); });
  document.getElementById('veil').addEventListener('click', () => setMenu(false));
  drawer.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('menu')) { setMenu(false); burger.focus(); } });

  // sticky stack: shrink the card being covered
  const cardEls = [...document.querySelectorAll('.card')];
  const stackFx = () => {
    if (reduce || innerWidth < 560) return;
    cardEls.forEach((c, i) => {
      const next = cardEls[i + 1];
      if (!next) return;
      const r = next.getBoundingClientRect();
      const p = Math.min(Math.max(1 - (r.top - 120) / innerHeight, 0), 1);
      c.style.transform = `scale(${1 - p * .06})`;
      c.style.filter = `brightness(${1 - p * .35})`;
    });
  };
  addEventListener('scroll', stackFx, { passive: true });

  // phone check: exactly 10 digits starting with 0 (06 12 34 56 78)
  // returns the number formatted for the message, or '' when it is not valid
  const cleanPhone = raw => {
    const d = raw.replace(/\D/g, '');
    if (!/^0[1-9]\d{8}$/.test(d) || /^(\d)\1+$/.test(d.slice(2))) return ''; // also refuses 0600000000
    return d.replace(/(\d{2})(?=\d)/g, '$1 ');
  };
  const form = document.getElementById('form'), telIn = form.tel;
  telIn.setAttribute('inputmode', 'numeric');
  telIn.setAttribute('maxlength', '10');
  // digits only, must start with 0, 10 digits max
  telIn.addEventListener('input', () => {
    let v = telIn.value.replace(/\D/g, '');
    while (v && v[0] !== '0') v = v.slice(1);
    telIn.value = v.slice(0, 10);
    telIn.removeAttribute('aria-invalid');
  });
  telIn.addEventListener('blur', () => {
    if (telIn.value.trim() && !cleanPhone(telIn.value)) telIn.setAttribute('aria-invalid', 'true');
  });

  // form: opens WhatsApp with the request pre-filled
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, note = document.getElementById('formNote');
    // anti-spam: hidden honeypot field + 20 s between two sends
    if (f.website.value) return;
    const now = Date.now();
    if (now - (form.lastSend || 0) < 20000) { note.classList.add('err'); note.textContent = 'Merci de patienter quelques secondes avant un nouvel envoi.'; return; }
    // keep plain text only: no control characters, limited length
    const clean = (v, max) => v.replace(/[\u0000-\u0008\u000B-\u001F\u007F<>]/g, '').trim().slice(0, max);
    const nom = clean(f.nom.value, 80), soc = clean(f.societe.value, 100), msg = clean(f.msg.value, 800);
    note.classList.remove('err');
    if (!nom || !f.tel.value.trim()) { note.classList.add('err'); note.textContent = 'Merci d’indiquer votre nom et votre téléphone.'; (nom ? f.tel : f.nom).focus(); return; }
    const tel = cleanPhone(f.tel.value);
    if (!tel) {
      f.tel.setAttribute('aria-invalid', 'true');
      note.classList.add('err');
      note.textContent = 'Le numéro doit contenir 10 chiffres et commencer par 0. Exemple : 0612345678.';
      f.tel.focus(); return;
    }
    const details = [`Nom : ${nom}`, soc && `Société : ${soc}`, `Téléphone : ${tel}`, msg && `Besoin : ${msg}`].filter(Boolean);
    const text = 'Bonjour PRIME ENERGY, je souhaite une démo.\n\n' + details.join('\n');
    const url = `https://wa.me/212666641272?text=${encodeURIComponent(text)}`;
    form.lastSend = now;
    const w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
    note.textContent = 'WhatsApp s’ouvre avec votre demande : appuyez sur Envoyer pour nous la transmettre.';
    f.reset();
  });
}

{
  const top = document.getElementById('toTop');
  const onScroll = () => top.classList.toggle('show', scrollY > innerHeight * .6);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top.addEventListener('click', e => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

{
  const lb = document.getElementById('lightbox'), img = document.getElementById('lbImg'), close = document.getElementById('lbClose');
  let last = null;
  const open = (src, alt, from) => {
    last = from; img.src = src; img.alt = alt || '';
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lb-on'); close.focus();
  };
  const shut = () => {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lb-on');
    if (last) last.focus();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('.zoom-btn');
    if (b) return open(b.dataset.src, b.dataset.alt, b);
    const z = e.target.closest('.zoomable');
    if (z) open(z.currentSrc || z.src, z.alt, z.closest('.card-img').querySelector('.zoom-btn'));
  });
  lb.addEventListener('click', shut);
  addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) shut(); });
}

// key figures: count up each time the card comes into view
(() => {
  const els = [...document.querySelectorAll('.stat .count[data-to]')];
  if (!els.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = el => {
    const to = +el.dataset.to, t0 = performance.now(), dur = 1200;
    const step = t => { const k = Math.max(0, Math.min(1, (t - t0) / dur)); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !still) run(e.target); }), { threshold: .6 });
  els.forEach(el => io.observe(el));
})();

// hero card: today's kWh ticks up slowly, like a live reading
(() => {
  const el = document.querySelector('.hc-kwh');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let v = 1267;
  setInterval(() => { v += 1 + Math.floor(Math.random() * 3); el.textContent = v.toLocaleString('fr-FR'); }, 2600);
})();
