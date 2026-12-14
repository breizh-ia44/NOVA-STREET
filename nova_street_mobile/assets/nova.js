/* NOVA STREET — comportements partagés du prototype mobile (parcours, profil, panier) */
(function () {
  var P = {"hoodie-h": {"n": "Hoodie Heavyweight 500G noir", "p": 109, "g": "h", "fam": "hoodie", "img": ["hoodie-h-1", "hoodie-h-2", "hoodie-h-3"]}, "hoodie-f": {"n": "Hoodie zippé écru & vert citron", "p": 109, "g": "f", "fam": "hoodie", "img": ["hoodie-f-1", "hoodie-f-2", "hoodie-f-3"]}, "pull-f": {"n": "Pull zippé réversible écru & vert citron", "p": 95, "g": "f", "fam": "pull", "img": ["pull-f-1", "pull-f-2", "pull-f-3"]}, "pull-h": {"n": "Pull réversible noir & orange", "p": 95, "g": "h", "fam": "pull", "img": ["pull-h-1", "pull-h-2", "pull-h-3"]}, "cargo-h": {"n": "Pantalon cargo noir à liserés orange", "p": 105, "g": "h", "fam": "cargo", "img": ["cargo-h-1", "cargo-h-2", "cargo-h-3"]}, "cargo-f": {"n": "Pantalon large noir à poches", "p": 105, "g": "f", "fam": "cargo", "img": ["cargo-f-1", "cargo-f-2", "cargo-f-3"]}, "tee-h": {"n": "T-shirt épais 280G noir & orange", "p": 49, "g": "h", "fam": "tee", "img": ["tee-h-1", "tee-h-2", "tee-h-3"]}, "tee-f": {"n": "T-shirt écru & vert citron", "p": 49, "g": "f", "fam": "tee", "img": ["tee-f-1", "tee-f-2", "tee-f-3"]}, "sac": {"n": "Sac bandoulière noir & orange", "p": 69, "g": "u", "fam": "sac", "img": ["sac-1", "sac-2", "sac-3"]}};
  var SZ = { u: ['Unique'], h: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'], f: ['XS', 'S', 'M', 'L', 'XL', '2XL'] };
  var GUIDE = {
    h: { title: 'TROUVER MA TAILLE — GUIDE DES TAILLES', rows: [['S','96–101',46,68],['M','102–107',48,70],['L','108–113',50,72],['XL','114–119',52,74],['2XL','120–125',54,76],['3XL','126–131',56,78],['4XL','132–137',58,80]] },
    f: { title: 'GUIDE DES TAILLES', rows: [['XS','90–95',44,66],['S','96–101',46,68],['M','102–107',48,70],['L','108–113',50,72],['XL','114–119',52,74],['2XL','120–125',54,76]] }
  };
  var MAT = { hoodie: 'coton biologique peigné, grammage lourd 500 g/m²', pull: 'maille alvéolée recyclée, finition réversible', cargo: 'coton et fibres recyclées', tee: 'coton biologique épais 280 g/m²', sac: 'textile alvéolé noir, détails orange, sangles réglables' };
  var DESC = { hoodie: 'Sweat à capuche coupe droite en matière épaisse, conçu pour l’usage urbain intensif, avec coutures doublées.', pull: 'Pull réversible en maille alvéolée, deux looks en une pièce, finitions soignées.', cargo: 'Pantalon coupe large avec poches cargo et liserés de couleur, pensé pour bouger toute la journée.', tee: 'T-shirt épais à la coupe nette, finitions contrastées, pensé pour durer.', sac: 'Sac bandoulière en textile alvéolé, détails orange, sangles réglables et logo brodé. Sans cuir ni matière animale.' };
  var CLS_ON = 'size-btn min-h-12 bg-primary-container text-on-primary-container border border-primary-container font-headline text-sm font-bold uppercase tracking-wider rounded-none transition-colors';
  var CLS_OFF = 'size-btn min-h-12 bg-surface-container-high text-on-surface border border-outline-variant font-headline text-sm font-bold uppercase tracking-wider rounded-none hover:border-outline transition-colors';
  var BTN = 'flex items-center justify-center w-full min-h-12 font-headline font-bold text-sm uppercase tracking-wider rounded-none ';
  var mem = {};
  function get(k) { try { var v = localStorage.getItem('nova_' + k); return v ? JSON.parse(v) : (mem[k] || null); } catch (e) { return mem[k] || null; } }
  function set(k, v) { mem[k] = v; try { localStorage.setItem('nova_' + k, JSON.stringify(v)); } catch (e) {} }
  var lines = (function () {
    var v = get('cart2'); if (v && v.length !== undefined) return v;
    var o = get('cart'); return (o && o.id && o.qty > 0) ? [{ id: o.id, size: o.size, qty: o.qty }] : [];
  })();
  function save() { set('cart2', lines); }
  function totalQty() { return lines.reduce(function (s, l) { return s + l.qty; }, 0); }
  var page = document.body.getAttribute('data-nova');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  window.NOVA = { cartQty: totalQty };

  /* ---------- navigation commune ---------- */
  $$('a').forEach(function (a) {
    if ($('img[alt="NOVA STREET"]', a)) a.setAttribute('href', 'accueil.html');
  });
  var MENU = { 'new_releases': ['Collection', 'checkroom'], 'checkroom': ['Nos engagements', 'eco'] };
  $$('#navigation-drawer a, #nav-drawer a').forEach(function (a) {
    var ic = $('.material-symbols-outlined', a); if (!ic) return;
    var m = MENU[ic.textContent.trim()]; if (!m) return;
    ic.textContent = m[1];
    var sp = $$('span', a).filter(function (x) { return x !== ic; })[0]; if (sp) sp.textContent = m[0];
  });
  var ACTIVE = { accueil: 'accueil.html', catalogue: 'catalogue.html', fiche: 'catalogue.html', panier: 'panier.html' }[page];
  $$('nav a').forEach(function (a) {
    var t = a.textContent.toLowerCase();
    var h = t.indexOf('accueil') > -1 ? 'accueil.html' : t.indexOf('collection') > -1 && !$('img', a) && t.indexOf('retour') < 0 ? 'catalogue.html' : t.indexOf('engagement') > -1 ? 'accueil.html#engagements' : t.indexOf('panier') > -1 ? 'panier.html' : null;
    if (!h) return;
    a.setAttribute('href', h);
    var on = h === ACTIVE, ic = $('.material-symbols-outlined', a);
    a.classList.toggle('bg-primary-container', on); a.classList.toggle('text-on-primary-container', on);
    $$('span', a).forEach(function (x) { if (x !== ic) x.classList.toggle('text-white', !on); });
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  var cartEl = document.getElementById('cart-link') || document.getElementById('cart-btn') || document.getElementById('cart-button');
  if (cartEl) {
    if (cartEl.tagName === 'A') cartEl.setAttribute('href', 'panier.html');
    else cartEl.addEventListener('click', function () { location.href = 'panier.html'; });
  }
  function sync() {
    if (!cartEl || page === 'panier') return;
    var q = NOVA.cartQty();
    var b = document.getElementById('cart-count') || document.getElementById('cart-badge') || $('.nova-badge', cartEl);
    if (!b) {
      b = document.createElement('span');
      b.className = 'nova-badge absolute top-2 right-1.5 min-w-[18px] h-[18px] px-1 bg-primary-container text-on-primary-container font-headline font-bold text-[11px] leading-[18px] text-center rounded-none';
      cartEl.appendChild(b);
    }
    b.textContent = q; b.classList.toggle('hidden', q === 0);
    cartEl.setAttribute('aria-label', 'Panier, ' + q + (q > 1 ? ' articles' : ' article'));
  }
  sync();

  /* ---------- fenêtre du bas (guide des tailles, confirmation) ---------- */
  function sheet(title, html) {
    var prev = document.activeElement;
    var bd = document.createElement('div');
    bd.className = 'fixed inset-0 z-[60] bg-black/70 flex items-end justify-center';
    var d = document.createElement('div');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sheet-title');
    d.className = 'w-full max-w-md max-h-[85vh] overflow-y-auto bg-surface-container border-t border-outline-variant p-4';
    d.innerHTML = '<div class="flex items-center justify-between gap-2 mb-3"><h2 id="sheet-title" class="font-headline font-extrabold text-lg uppercase tracking-tight text-on-surface">' + title + '</h2><button type="button" id="sheet-close" aria-label="Fermer" class="min-h-12 min-w-12 flex items-center justify-center text-on-surface"><span aria-hidden="true" class="material-symbols-outlined">close</span></button></div>' + html;
    bd.appendChild(d); document.body.appendChild(bd);
    function close() { document.removeEventListener('keydown', key); bd.remove(); if (prev && prev.focus) prev.focus(); }
    function key(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        var f = $$('a[href],button', d); if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    document.addEventListener('keydown', key);
    bd.addEventListener('click', function (e) { if (e.target === bd) close(); });
    $('#sheet-close', d).addEventListener('click', close);
    $('#sheet-close', d).focus();
  }

  /* ---------- accueil / catalogue : ouvrir la fiche ---------- */
  function go(id) { set('last', id); location.href = 'fiche.html?p=' + id; }
  if (page === 'catalogue' || page === 'accueil') {
    $$('article[data-pid]').forEach(function (art) {
      var id = art.getAttribute('data-pid');
      var title = $('h2,h3', art);
      if (title && !$('a', title)) title.innerHTML = '<a href="fiche.html?p=' + id + '" class="hover:text-primary focus-visible:underline">' + title.innerHTML + '</a>';
      $$('button', art).forEach(function (b) { b.addEventListener('click', function () { go(id); }); });
      var im = $('img', art); if (im) { im.style.cursor = 'pointer'; im.addEventListener('click', function () { go(id); }); }
    });
  }

  /* ---------- fiche produit : un seul écran, bascule Karim / Léa ---------- */
  if (page === 'fiche') {
    var q = /[?&]p=([a-z-]+)/.exec(location.search);
    var cur = (q && P[q[1]]) ? q[1] : (get('last') && P[get('last')] ? get('last') : 'hoodie-h');
    var main = $('main');
    var back = $('main > div');
    back.classList.add('sticky', 'top-16', 'z-40');
    var bl = $('a', back); if (bl) bl.setAttribute('href', 'catalogue.html');
    var bar = document.createElement('div');
    bar.className = 'px-4 py-3 border-b border-outline-variant bg-surface flex items-center gap-3';
    bar.innerHTML = '<span id="persona-label" class="font-headline text-xs font-bold uppercase tracking-widest text-white">Profil</span><div role="group" aria-labelledby="persona-label" class="flex flex-1"><button type="button" data-who="h" class="persona-btn flex-1 min-h-12 px-2 border font-headline font-bold text-xs uppercase tracking-wider">Karim · S → 4XL</button><button type="button" data-who="f" class="persona-btn flex-1 min-h-12 px-2 border font-headline font-bold text-xs uppercase tracking-wider">Léa · XS → 2XL</button></div>';
    back.insertAdjacentElement('afterend', bar);
    var h1 = $('main h1'), price = h1.nextElementSibling, desc = $('p.leading-relaxed', main);
    var group = $('[role="radiogroup"]'), label = document.getElementById('selected-size-label');
    var thumbs = $$('.thumb-btn'), mainImg = document.getElementById('main-product-image');
    function secList(prefix) { var h = $$('h2', main).filter(function (x) { return x.textContent.trim().indexOf(prefix) === 0; })[0]; return h ? $$('li', h.parentNode) : []; }
    function img(n) { return 'assets/' + n + '.jpg'; }
    function selectSize(s) {
      label.textContent = 'TAILLE : ' + s;
      $$('.size-btn').forEach(function (b) {
        var on = b.getAttribute('data-size') === s;
        b.setAttribute('aria-checked', on ? 'true' : 'false'); b.className = on ? CLS_ON : CLS_OFF;
      });
    }
    function selectThumb(i) {
      thumbs.forEach(function (b, k) { b.classList.toggle('border-primary-container', k === i); });
      mainImg.src = img(P[cur].img[i]);
    }
    function render(id) {
      var p = P[id], g = p.g; cur = id; set('last', id);
      document.title = 'NOVA STREET — ' + p.n;
      h1.textContent = p.n; price.textContent = p.p + ' €';
      desc.textContent = DESC[p.fam];
      mainImg.alt = p.n + ' — vue principale';
      thumbs.forEach(function (b, k) {
        b.setAttribute('data-img', img(p.img[k]));
        var im = $('img', b); im.src = img(p.img[k]); im.alt = p.n + ' — vue ' + (k + 1);
      });
      group.innerHTML = SZ[g].map(function (s) { return '<button type="button" role="radio" aria-checked="false" data-size="' + s + '" class="' + CLS_OFF + '">' + s + '</button>'; }).join('');
      var c = [
        'Matière : ' + MAT[p.fam] + '.',
        g === 'f' ? 'Composition, sans matière d’origine animale.' : 'Teinture sans métaux lourds, finitions résistantes.',
        'Confection éthique en atelier partenaire (contenu fictif).'
      ];
      var d = ['Coutures doublées aux épaules, emmanchures et poignets.', 'Finitions haute densité, résistantes à de nombreux lavages.', 'Étiquettes en coton recyclé, aucune matière animale.'];
      secList('COMPOSITION').forEach(function (li, i) { if (li.children[1]) li.children[1].textContent = c[i]; });
      secList('FAIT POUR DURER').forEach(function (li, i) { if (li.children[1]) li.children[1].textContent = d[i]; });
      $$('.persona-btn').forEach(function (b) {
        var on = b.getAttribute('data-who') === g;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.className = 'persona-btn flex-1 min-h-12 px-2 border font-headline font-bold text-xs uppercase tracking-wider ' + (on ? 'bg-primary-container text-on-primary-container border-primary-container' : 'bg-surface-container-high text-on-surface border-outline-variant');
      });
      var tl = $$('a', main).filter(function (x) { return x.textContent.indexOf('Trouver ma taille') > -1; })[0]; if (tl) tl.classList.toggle('hidden', g === 'u');
      selectSize(SZ[g][0]); selectThumb(0);
      try { history.replaceState(null, '', '?p=' + id); } catch (e) {}
    }
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target : e.target.parentNode, b;
      if ((b = t.closest('.size-btn'))) selectSize(b.getAttribute('data-size'));
      else if ((b = t.closest('.thumb-btn'))) selectThumb(thumbs.indexOf(b));
      else if ((b = t.closest('.persona-btn'))) {
        var w = b.getAttribute('data-who'); var t2 = P[P[cur].fam + '-' + w] ? P[cur].fam + '-' + w : 'hoodie-' + w; if (P[cur].g !== w) render(t2);
      } else if ((b = t.closest('a')) && b.textContent.indexOf('Trouver ma taille') > -1) {
        e.preventDefault();
        var g = P[cur].g, G = GUIDE[g], sel = label.textContent.replace('TAILLE : ', '');
        sheet(G.title, '<p class="text-sm text-on-surface-variant mb-3">Coupe droite structurée, pensée pour les carrures larges et le port par-dessus un sweat épais. Tailles indicatives (contenu fictif).</p><div class="overflow-x-auto"><table class="w-full text-sm text-left"><caption class="sr-only">' + G.title + '</caption><thead><tr class="text-on-surface-variant"><th scope="col" class="py-2 pr-2">Taille</th><th scope="col" class="py-2 pr-2">Poitrine (cm)</th><th scope="col" class="py-2 pr-2">Épaules (cm)</th><th scope="col" class="py-2">Longueur (cm)</th></tr></thead><tbody>' + G.rows.map(function (r) { return '<tr class="border-t border-outline-variant ' + (r[0] === sel ? 'text-primary font-bold' : 'text-on-surface') + '"><th scope="row" class="py-3 pr-2">' + r[0] + '</th><td class="py-3 pr-2">' + r[1] + '</td><td class="py-3 pr-2">' + r[2] + '</td><td class="py-3">' + r[3] + '</td></tr>'; }).join('') + '</tbody></table></div>');
      }
    });
    document.getElementById('add-to-cart-btn').addEventListener('click', function () {
      var btn = this, size = label.textContent.replace('TAILLE : ', ''), p = P[cur];
      var ex = lines.filter(function (l) { return l.id === cur && l.size === size; })[0];
      if (ex) ex.qty++; else lines.push({ id: cur, size: size, qty: 1 });
      save(); sync();
      var orig = btn.innerHTML; btn.innerHTML = '<span>AJOUTÉ AU PANIER ✓</span>';
      setTimeout(function () { btn.innerHTML = orig; }, 1500);
      sheet('AJOUTÉ AU PANIER', '<p class="text-base text-on-surface mb-1">' + p.n + '</p><p class="text-sm text-on-surface-variant mb-4">Taille : ' + size + ' · ' + p.p + ' €</p><p class="text-sm text-on-surface-variant mb-4">' + totalQty() + (totalQty() > 1 ? ' articles' : ' article') + ' dans ton panier.</p><div class="flex flex-col gap-2"><a href="panier.html" class="' + BTN + 'bg-primary-container text-on-primary-container">VOIR LE PANIER</a><a href="catalogue.html" class="' + BTN + 'bg-surface-container-high text-on-surface border border-outline-variant">CONTINUER MES ACHATS</a></div>');
    });
    render(cur);
  }

  /* ---------- panier : plusieurs articles ---------- */
  if (page === 'panier') {
    var box = document.getElementById('cart-items'), cls = box.getAttribute('data-itemcls');
    var sum = document.getElementById('summary-card'), empty = document.getElementById('empty-cart-card');
    var ttl = document.getElementById('cart-title'), badge = document.getElementById('cart-badge'), rest = document.getElementById('restore-item-btn');
    var removed = null;
    function lineHTML(l, i) {
      var p = P[l.id];
      return '<section class="' + cls + '" data-i="' + i + '" aria-label="' + p.n + ', taille ' + l.size + '"><div class="flex gap-4"><div class="w-24 h-28 shrink-0 bg-surface-container-lowest border border-surface-container-highest rounded-none overflow-hidden"><img alt="' + p.n + '" class="w-full h-full object-cover" src="assets/' + p.img[0] + '.jpg"></div><div class="flex-1 flex flex-col justify-between min-w-0"><div><div class="flex items-start justify-between gap-2"><h2 class="font-headline font-bold text-base leading-tight uppercase tracking-wide text-on-surface">' + p.n.replace('&', '&amp;') + '</h2><span class="font-headline font-bold text-base text-on-surface tabular-nums shrink-0">' + p.p + ' €</span></div><div class="mt-2 flex flex-wrap items-center gap-2"><span class="inline-flex items-center px-2 py-1 bg-surface-container-high border border-outline-variant font-headline font-bold text-xs uppercase tracking-wider text-on-surface rounded-none">Taille : ' + l.size + '</span><a href="fiche.html?p=' + l.id + '" class="font-body text-xs text-secondary underline underline-offset-4">Modifier sur la fiche</a></div></div><div class="mt-3 flex items-center gap-1.5 text-primary"><span aria-hidden="true" class="material-symbols-outlined text-base">verified</span><span class="font-body text-xs font-medium tracking-wide">Matières sans origine animale</span></div></div></div><div class="border-t border-surface-container-highest"></div><div class="flex items-center justify-between gap-3"><div class="flex items-center bg-surface-container-high border border-outline-variant rounded-none"><button type="button" data-act="minus" data-i="' + i + '" aria-label="Diminuer la quantité, ' + p.n + '" class="min-h-12 min-w-12 flex items-center justify-center text-on-surface hover:bg-surface-variant active:scale-95 rounded-none"><span aria-hidden="true" class="material-symbols-outlined text-lg">remove</span></button><span aria-live="polite" class="min-w-[40px] text-center font-headline font-bold text-base text-on-surface tabular-nums select-none">' + l.qty + '</span><button type="button" data-act="plus" data-i="' + i + '" aria-label="Augmenter la quantité, ' + p.n + '" class="min-h-12 min-w-12 flex items-center justify-center text-on-surface hover:bg-surface-variant active:scale-95 rounded-none"><span aria-hidden="true" class="material-symbols-outlined text-lg">add</span></button></div><button type="button" data-act="del" data-i="' + i + '" aria-label="Retirer ' + p.n + '" class="min-h-12 px-4 flex items-center gap-1.5 text-secondary hover:text-error border border-transparent hover:border-outline-variant font-headline font-bold text-xs uppercase tracking-wider rounded-none"><span aria-hidden="true" class="material-symbols-outlined text-base">delete</span><span>Retirer</span></button></div></section>';
    }
    function draw() {
      var q = totalQty(), t = lines.reduce(function (s, l) { return s + l.qty * P[l.id].p; }, 0);
      box.innerHTML = lines.map(lineHTML).join('');
      ttl.textContent = 'TON PANIER (' + q + ')';
      badge.textContent = q; badge.classList.toggle('hidden', q === 0);
      cartEl.setAttribute('aria-label', 'Panier, ' + q + (q > 1 ? ' articles' : ' article'));
      document.getElementById('summary-subtotal').textContent = t + ' €';
      document.getElementById('summary-total').textContent = t + ' €';
      sum.classList.toggle('hidden', q === 0); box.classList.toggle('hidden', q === 0); empty.classList.toggle('hidden', q !== 0);
      if (removed) { rest.textContent = 'Restaurer ' + P[removed.id].n; rest.classList.remove('hidden'); } else rest.classList.add('hidden');
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      var i = +b.getAttribute('data-i'), act = b.getAttribute('data-act');
      if (act === 'plus') lines[i].qty++;
      else if (act === 'minus' && lines[i].qty > 1) lines[i].qty--;
      else if (act === 'del') removed = lines.splice(i, 1)[0];
      save(); draw();
      if (act === 'del') ttl.setAttribute('tabindex', '-1'), ttl.focus();
      else { var nb = $('button[data-i="' + i + '"][data-act="' + act + '"]'); if (nb) nb.focus(); }
    });
    rest.addEventListener('click', function () { if (removed) { lines.push(removed); removed = null; save(); draw(); } });
    document.getElementById('checkout-btn').addEventListener('click', function () { document.getElementById('prototype-feedback').classList.remove('hidden'); });
    var lnk = document.createElement('a');
    lnk.href = 'catalogue.html'; lnk.className = BTN + 'bg-primary-container text-on-primary-container'; lnk.textContent = 'DÉCOUVRIR LA COLLECTION';
    empty.appendChild(lnk);
    draw();
  }
})();
