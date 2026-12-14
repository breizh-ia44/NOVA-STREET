/* NOVA STREET — comportements partagés du prototype desktop (mêmes données que le mobile) */
(function () {
  var P = {"hoodie-h": {"n": "Hoodie Heavyweight 500G noir", "p": 109, "g": "h", "fam": "hoodie", "img": ["hoodie-h-1", "hoodie-h-2", "hoodie-h-3"]}, "hoodie-f": {"n": "Hoodie zippé écru & vert citron", "p": 109, "g": "f", "fam": "hoodie", "img": ["hoodie-f-1", "hoodie-f-2", "hoodie-f-3"]}, "pull-f": {"n": "Pull zippé réversible écru & vert citron", "p": 95, "g": "f", "fam": "pull", "img": ["pull-f-1", "pull-f-2", "pull-f-3"]}, "pull-h": {"n": "Pull réversible noir & orange", "p": 95, "g": "h", "fam": "pull", "img": ["pull-h-1", "pull-h-2", "pull-h-3"]}, "cargo-h": {"n": "Pantalon cargo noir à liserés orange", "p": 105, "g": "h", "fam": "cargo", "img": ["cargo-h-1", "cargo-h-2", "cargo-h-3"]}, "cargo-f": {"n": "Pantalon large noir à poches", "p": 105, "g": "f", "fam": "cargo", "img": ["cargo-f-1", "cargo-f-2", "cargo-f-3"]}, "tee-h": {"n": "T-shirt épais 280G noir & orange", "p": 49, "g": "h", "fam": "tee", "img": ["tee-h-1", "tee-h-2", "tee-h-3"]}, "tee-f": {"n": "T-shirt écru & vert citron", "p": 49, "g": "f", "fam": "tee", "img": ["tee-f-1", "tee-f-2", "tee-f-3"]}, "sac": {"n": "Sac bandoulière noir & orange", "p": 69, "g": "u", "fam": "sac", "img": ["sac-1", "sac-2", "sac-3"]}};
  var SZ = { u: ['Unique'], h: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'], f: ['XS', 'S', 'M', 'L', 'XL', '2XL'] };
  var GUIDE = {
    h: { title: 'TROUVER MA TAILLE — GUIDE DES TAILLES', rows: [['S','96–101',46,68],['M','102–107',48,70],['L','108–113',50,72],['XL','114–119',52,74],['2XL','120–125',54,76],['3XL','126–131',56,78],['4XL','132–137',58,80]] },
    f: { title: 'GUIDE DES TAILLES', rows: [['XS','90–95',44,66],['S','96–101',46,68],['M','102–107',48,70],['L','108–113',50,72],['XL','114–119',52,74],['2XL','120–125',54,76]] }
  };
  var MAT = { hoodie: 'coton biologique peigné, grammage lourd 500 g/m²', pull: 'maille alvéolée recyclée, finition réversible', cargo: 'coton et fibres recyclées', tee: 'coton biologique épais 280 g/m²', sac: 'textile alvéolé noir, détails orange, sangles réglables' };
  var DESC = { hoodie: 'Sweat à capuche coupe droite en matière épaisse, conçu pour l’usage urbain intensif, avec coutures doublées.', pull: 'Pull réversible en maille alvéolée, deux looks en une pièce, finitions soignées.', cargo: 'Pantalon coupe large avec poches cargo et liserés de couleur, pensé pour bouger toute la journée.', tee: 'T-shirt épais à la coupe nette, finitions contrastées, pensé pour durer.', sac: 'Sac bandoulière en textile alvéolé, détails orange, sangles réglables et logo brodé. Sans cuir ni matière animale.' };
  var T_ON = 'size-tile w-14 h-12 border font-label-md text-label-md hover:border-outline transition-colors bg-primary-container border-primary-container text-on-primary-fixed font-bold';
  var T_OFF = 'size-tile w-14 h-12 border font-label-md text-label-md hover:border-outline transition-colors bg-surface-container border-outline-variant text-on-surface';
  var BTN = 'inline-flex items-center justify-center min-h-[48px] px-6 font-label-md text-label-md font-bold uppercase ';
  var mem = {};
  function get(k) { try { var v = localStorage.getItem('nova_' + k); return v ? JSON.parse(v) : (mem[k] || null); } catch (e) { return mem[k] || null; } }
  function set(k, v) { mem[k] = v; try { localStorage.setItem('nova_' + k, JSON.stringify(v)); } catch (e) {} }
  var lines = (function () { var v = get('cart2'); return (v && v.length !== undefined) ? v : []; })();
  function save() { set('cart2', lines); }
  function totalQty() { return lines.reduce(function (s, l) { return s + l.qty; }, 0); }
  var page = document.body.getAttribute('data-nova');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- navigation commune ---------- */
  var hdr = $('header');
  $$('a', hdr).forEach(function (a) { if ($('img[alt="NOVA STREET"]', a)) a.setAttribute('href', 'accueil.html'); });
  var ACTIVE = { accueil: 'accueil.html', catalogue: 'catalogue.html', fiche: 'catalogue.html', panier: null }[page];
  $$('nav a', hdr).forEach(function (a) {
    var t = a.textContent.trim().toLowerCase();
    var h = t === 'accueil' ? 'accueil.html' : t === 'collection' ? 'catalogue.html' : t === 'engagement' ? 'accueil.html#engagement' : null;
    if (!h) return;
    a.setAttribute('href', h);
    var on = h === ACTIVE;
    ['font-bold', 'text-[#E75713]', 'border-b-2', 'border-[#E75713]'].forEach(function (c) { a.classList.toggle(c, on); });
    a.classList.toggle('text-[#FFFFFF]', !on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  var cartEl = $$('a', hdr).filter(function (a) { return a.textContent.indexOf('PANIER') > -1; })[0];
  if (cartEl) cartEl.setAttribute('href', 'panier.html');
  function sync() {
    if (!cartEl) return;
    var q = totalQty(), sp = $$('span', cartEl).filter(function (s) { return /^\(?\d+\)?$/.test(s.textContent.trim()) || s.id === 'nav-cart-count' || s.id === 'cart-count'; })[0];
    if (!sp) { sp = document.createElement('span'); cartEl.appendChild(sp); }
    if (sp.id === 'nav-cart-count') sp.textContent = q; else sp.textContent = '(' + q + ')';
    if (sp.id !== 'nav-cart-count') { /* texte déjà entre parenthèses */ }
    cartEl.setAttribute('aria-label', 'Panier, ' + q + (q > 1 ? ' articles' : ' article'));
  }
  sync();

  /* ---------- boîte de dialogue centrée ---------- */
  function dialog(title, html) {
    var prev = document.activeElement;
    var bd = document.createElement('div');
    bd.className = 'fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4';
    var d = document.createElement('div');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'nova-dlg-title');
    d.className = 'w-full max-w-lg bg-[#151517] border border-outline-variant p-6 flex flex-col gap-4';
    d.innerHTML = '<div class="flex items-center justify-between border-b border-outline-variant pb-3"><h2 id="nova-dlg-title" class="font-headline-sm text-headline-sm text-on-surface uppercase">' + title + '</h2><button type="button" id="nova-dlg-close" aria-label="Fermer" class="min-w-[48px] min-h-[48px] inline-flex items-center justify-center text-on-surface hover:text-[#E75713]"><span aria-hidden="true" class="material-symbols-outlined">close</span></button></div>' + html;
    bd.appendChild(d); document.body.appendChild(bd);
    function close() { document.removeEventListener('keydown', key); bd.remove(); if (prev && prev.focus) prev.focus(); }
    function key(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        var f = $$('a[href],button', d), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    document.addEventListener('keydown', key);
    bd.addEventListener('click', function (e) { if (e.target === bd) close(); });
    $('#nova-dlg-close', d).addEventListener('click', close); $('#nova-dlg-close', d).focus();
  }
  /* Échap ferme aussi les fenêtres déjà présentes dans les pages (engagement, guide des tailles) */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    ['engagement-modal', 'size-guide-modal'].forEach(function (id) { var m = document.getElementById(id); if (m && !m.classList.contains('hidden')) { m.classList.add('hidden'); m.classList.remove('flex'); } });
  });

  /* ---------- accueil / catalogue : ouvrir la fiche ---------- */
  function go(id) { set('last', id); location.href = 'fiche.html?p=' + id; }
  if (page === 'catalogue' || page === 'accueil') {
    $$('article[data-pid]').forEach(function (art) {
      var id = art.getAttribute('data-pid'), title = $('h2,h3', art);
      if (title && !$('a', title)) title.innerHTML = '<a href="fiche.html?p=' + id + '" class="hover:text-[#E75713] focus-visible:underline">' + title.innerHTML + '</a>';
      $$('button', art).forEach(function (b) { b.addEventListener('click', function () { go(id); }); });
      var im = $('img', art); if (im) { im.style.cursor = 'pointer'; im.addEventListener('click', function () { go(id); }); }
    });
  }

  /* ---------- fiche produit : un seul écran, bascule Karim / Léa ---------- */
  if (page === 'fiche') {
    var q = /[?&]p=([a-z-]+)/.exec(location.search);
    var cur = (q && P[q[1]]) ? q[1] : (get('last') && P[get('last')] ? get('last') : 'hoodie-h');
    var wrap = $('main > div'), back = $('main > div > div');
    var bl = $('a', back); if (bl) bl.setAttribute('href', 'catalogue.html');
    var bar = document.createElement('div');
    bar.className = 'flex items-center gap-4 pb-space-sm mb-space-md border-b border-outline-variant';
    bar.innerHTML = '<span id="persona-label" class="font-label-md text-label-md text-on-surface uppercase">Profil</span><div role="group" aria-labelledby="persona-label" class="flex gap-2"><button type="button" data-who="h" class="persona-btn min-h-[48px] px-5 border font-label-md text-label-md uppercase">Karim · S → 4XL</button><button type="button" data-who="f" class="persona-btn min-h-[48px] px-5 border font-label-md text-label-md uppercase">Léa · XS → 2XL</button></div>';
    back.insertAdjacentElement('afterend', bar);
    var h1 = $('main h1'), aside = $('aside', wrap), price = $('.font-price-lg', aside), desc = price.nextElementSibling;
    var group = $('[role="radiogroup"]'), label = document.getElementById('selected-size-label');
    var thumbs = $$('.thumbnail-btn'), mainImg = document.getElementById('main-product-image');
    function secList(prefix) { var h = $$('h2', aside).filter(function (x) { return x.textContent.trim().indexOf(prefix) === 0; })[0]; return h ? $$('li', h.parentNode.parentNode) : []; }
    function img(n) { return 'assets/' + n + '.jpg'; }
    window.selectSize = function (btn, size) {
      $$('.size-tile').forEach(function (b) { b.className = T_OFF; b.setAttribute('aria-checked', 'false'); });
      btn.className = T_ON; btn.setAttribute('aria-checked', 'true'); label.textContent = size;
    };
    window.selectThumbnail = function (btn) {
      thumbs.forEach(function (b) { b.classList.remove('border-2', 'border-primary-container'); b.classList.add('border', 'border-outline-variant'); });
      btn.classList.remove('border', 'border-outline-variant'); btn.classList.add('border-2', 'border-primary-container');
      mainImg.src = $('img', btn).src;
    };
    function render(id) {
      var p = P[id], g = p.g; cur = id; set('last', id);
      document.title = 'NOVA STREET — ' + p.n;
      h1.textContent = p.n; price.textContent = p.p + ' €'; desc.textContent = DESC[p.fam];
      mainImg.alt = p.n + ' — vue principale';
      thumbs.forEach(function (b, k) { var im = $('img', b); im.src = img(p.img[k]); im.alt = ''; b.setAttribute('aria-label', 'Vue ' + (k + 1) + ' — ' + p.n); });
      group.innerHTML = SZ[g].map(function (s, i) { return '<button type="button" role="radio" aria-checked="false" class="' + T_OFF + '" onclick="selectSize(this, \'' + s + '\')">' + s + '</button>'; }).join('');
      selectSize(group.firstElementChild, SZ[g][0]);
      selectThumbnail(thumbs[0]);
      var c = ['Matière : ' + MAT[p.fam] + '.', g === 'f' ? 'Composition, sans matière d’origine animale.' : 'Teinture sans métaux lourds, finitions résistantes.', 'Confection éthique en atelier partenaire (contenu fictif).'];
      var d = ['Coutures doublées aux épaules, emmanchures et poignets.', 'Finitions haute densité, résistantes à de nombreux lavages.', 'Étiquettes en coton recyclé, aucune matière animale.'];
      secList('COMPOSITION').forEach(function (li, i) { li.textContent = c[i]; });
      secList('FAIT POUR DURER').forEach(function (li, i) { li.textContent = d[i]; });
      var gl = $$('button', aside).filter(function (b) { return b.textContent.indexOf('Trouver ma taille') > -1; })[0]; if (gl) gl.classList.toggle('hidden', g === 'u');
      $$('.persona-btn').forEach(function (b) {
        var on = b.getAttribute('data-who') === g; b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.className = 'persona-btn min-h-[48px] px-5 border font-label-md text-label-md uppercase ' + (on ? 'bg-[#E75713] text-[#0B0B0C] border-[#E75713]' : 'bg-[#212124] text-[#F1F0EC] border-outline-variant hover:border-[#F1F0EC]');
      });
      try { history.replaceState(null, '', '?p=' + id); } catch (e) {}
    }
    $$('.persona-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var w = b.getAttribute('data-who'); if (P[cur].g === w) return;
        render(P[P[cur].fam + '-' + w] ? P[cur].fam + '-' + w : 'hoodie-' + w);
      });
    });
    window.openSizeGuide = function () {
      var G = GUIDE[P[cur].g], sel = label.textContent, m = document.getElementById('size-guide-modal');
      document.getElementById('size-guide-title').textContent = G.title;
      $('tbody', m).innerHTML = G.rows.map(function (r) { var on = r[0] === sel; return '<tr class="border-b border-outline-variant/50' + (on ? ' bg-surface-container' : '') + '"><td class="py-2 pr-4 font-bold ' + 'text-on-surface' + '">' + r[0] + '</td><td class="py-2 pr-4">' + r[1] + '</td><td class="py-2 pr-4">' + r[2] + '</td><td class="py-2">' + r[3] + '</td></tr>'; }).join('');
      m.classList.remove('hidden'); m.classList.add('flex'); $('button', m).focus();
    };
    window.closeSizeGuide = function () { var m = document.getElementById('size-guide-modal'); m.classList.add('hidden'); m.classList.remove('flex'); };
    window.addToCart = function (btn) {
      var size = label.textContent, p = P[cur];
      var ex = lines.filter(function (l) { return l.id === cur && l.size === size; })[0];
      if (ex) ex.qty++; else lines.push({ id: cur, size: size, qty: 1 });
      save(); sync();
      var orig = btn.textContent; btn.textContent = 'AJOUTÉ AU PANIER ✓'; setTimeout(function () { btn.textContent = orig; }, 1500);
      dialog('AJOUTÉ AU PANIER', '<p class="font-body-md text-body-md text-on-surface">' + p.n + '</p><p class="font-body-md text-body-md text-on-surface-variant">Taille : ' + size + ' · ' + p.p + ' €</p><p class="font-body-md text-body-md text-on-surface-variant">' + totalQty() + (totalQty() > 1 ? ' articles' : ' article') + ' dans ton panier.</p><div class="flex flex-wrap gap-3 pt-2"><a href="panier.html" class="' + BTN + 'bg-[#F1F0EC] text-[#0B0B0C] border-b-4 border-[#E75713]">VOIR LE PANIER</a><a href="catalogue.html" class="' + BTN + 'border border-outline-variant text-on-surface">CONTINUER MES ACHATS</a></div>');
    };
    render(cur);
  }

  /* ---------- panier : plusieurs articles ---------- */
  if (page === 'panier') {
    var box = document.getElementById('cart-items'), cls = box.getAttribute('data-itemcls');
    var empty = document.getElementById('empty-cart-state'), rest = document.getElementById('restore-item-btn');
    var removed = null;
    function lineHTML(l, i) {
      var p = P[l.id];
      return '<article class="' + cls + '" data-i="' + i + '" aria-label="' + p.n + ', taille ' + l.size + '"><div class="w-full sm:w-44 md:w-48 shrink-0 aspect-[4/5] bg-[#212124] border border-outline-variant rounded-none overflow-hidden"><img class="w-full h-full object-cover" src="assets/' + p.img[0] + '.jpg" alt="' + p.n + '"></div><div class="flex-1 flex flex-col justify-between gap-space-sm"><div class="flex flex-col gap-2"><div class="flex flex-wrap items-start justify-between gap-2"><h2 class="font-headline-md text-headline-md uppercase text-[#F1F0EC]">' + p.n.replace('&', '&amp;') + '</h2><p class="font-price-lg text-price-lg text-[#F1F0EC] tabular-nums">' + (p.p * l.qty) + ' €</p></div><div class="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1"><span class="font-label-md text-label-md text-[#F1F0EC] bg-[#212124] border border-outline-variant px-3 py-1.5 rounded-none">Taille : ' + l.size + '</span><a href="fiche.html?p=' + l.id + '" class="font-label-sm text-label-sm text-[#BDBAB3] underline underline-offset-4">Modifier sur la fiche</a></div><div class="inline-flex items-center gap-2 text-[#BDBAB3] pt-1"><span class="material-symbols-outlined text-[18px] text-[#F1F0EC]" aria-hidden="true">eco</span><span class="font-label-sm text-label-sm">Matières sans origine animale</span></div></div><div class="flex flex-wrap items-center justify-between gap-4 pt-space-sm border-t border-outline-variant"><div class="flex items-center"><span class="font-label-sm text-label-sm text-[#BDBAB3] uppercase mr-3">Quantité (' + p.p + ' € l’unité)</span><div class="inline-flex items-center border border-outline-variant bg-[#212124] rounded-none"><button type="button" data-act="minus" data-i="' + i + '" aria-label="Diminuer la quantité, ' + p.n + '" class="w-12 h-12 flex items-center justify-center text-[#F1F0EC] hover:bg-[#151517] hover:text-[#E75713]"><span aria-hidden="true" class="material-symbols-outlined text-[20px]">remove</span></button><span aria-live="polite" class="w-12 h-12 flex items-center justify-center font-price-md text-price-md text-[#F1F0EC] tabular-nums border-x border-outline-variant">' + l.qty + '</span><button type="button" data-act="plus" data-i="' + i + '" aria-label="Augmenter la quantité, ' + p.n + '" class="w-12 h-12 flex items-center justify-center text-[#F1F0EC] hover:bg-[#151517] hover:text-[#E75713]"><span aria-hidden="true" class="material-symbols-outlined text-[20px]">add</span></button></div></div><button type="button" data-act="del" data-i="' + i + '" aria-label="Retirer ' + p.n + '" class="min-h-[48px] px-4 inline-flex items-center gap-2 font-label-md text-label-md text-[#BDBAB3] hover:text-error border border-transparent hover:border-outline-variant rounded-none"><span aria-hidden="true" class="material-symbols-outlined text-[18px]">delete</span><span>Retirer</span></button></div></div></article>';
    }
    function draw() {
      var n = totalQty(), t = lines.reduce(function (s, l) { return s + l.qty * P[l.id].p; }, 0);
      box.innerHTML = lines.map(lineHTML).join('');
      document.getElementById('page-cart-count').textContent = n; sync();
      document.getElementById('summary-subtotal').textContent = t + ' €'; document.getElementById('summary-total').textContent = t + ' €';
      empty.classList.toggle('hidden', n !== 0); box.classList.toggle('hidden', n === 0);
      if (removed) { rest.textContent = 'Restaurer ' + P[removed.id].n; rest.classList.remove('hidden'); } else rest.classList.add('hidden');
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      var i = +b.getAttribute('data-i'), act = b.getAttribute('data-act');
      if (act === 'plus') lines[i].qty++; else if (act === 'minus' && lines[i].qty > 1) lines[i].qty--; else if (act === 'del') removed = lines.splice(i, 1)[0];
      save(); draw();
      var h = $('h1'); if (act === 'del') { h.setAttribute('tabindex', '-1'); h.focus(); } else { var nb = $('button[data-i="' + i + '"][data-act="' + act + '"]'); if (nb) nb.focus(); }
    });
    rest.addEventListener('click', function () { if (removed) { lines.push(removed); removed = null; save(); draw(); } });
    document.getElementById('validate-prototype-btn').addEventListener('click', function () { document.getElementById('prototype-feedback').classList.remove('hidden'); });
    var lnk = document.createElement('a'); lnk.href = 'catalogue.html'; lnk.className = BTN + 'bg-[#F1F0EC] text-[#0B0B0C] border-b-4 border-[#E75713]'; lnk.textContent = 'DÉCOUVRIR LA COLLECTION'; empty.appendChild(lnk);
    draw();
  }
})();
