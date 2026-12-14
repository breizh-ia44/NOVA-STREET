(function(){
document.querySelectorAll('#engagement-modal').forEach(function(x){x.remove()});
var T=[['1. Matières végétales','Composition détaillée et visible sur chaque fiche produit, sans origine animale.'],['2. Fait pour durer','Tissu épais haute tenue, coutures doublées et finitions solides pour un usage urbain intensif.'],['3. Coupes XS à 4XL','Patronages inclusifs et structurés pour s\'adapter à chaque morphologie.']];
var m=document.createElement('div');m.id='engagement-modal';m.className='hidden';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','eng-title');
m.innerHTML='<div class="eng-box"><div class="eng-head"><h2 id="eng-title">Notre engagement</h2><button type="button" aria-label="Fermer">✕</button></div>'+T.map(function(t){return '<section><h3>'+t[0]+'</h3><p>'+t[1]+'</p></section>'}).join('')+'</div>';
document.body.appendChild(m);
var links=[].filter.call(document.querySelectorAll('a'),function(a){return /engagement/i.test(a.textContent)});
links.forEach(function(a){a.setAttribute('aria-haspopup','dialog');a.setAttribute('aria-expanded','false')});
document.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&links.indexOf(a)>-1){e.preventDefault();e.stopPropagation();var dr=a.closest('#navigation-drawer,#nav-drawer');if(dr){var x=dr.querySelector('button');if(x)x.click();var mb=document.querySelector('header button');if(mb)mb.focus()}else a.focus();m.classList.remove('hidden')}else if(e.target===m||e.target.closest('#engagement-modal button'))m.classList.add('hidden')},true);
new MutationObserver(function(){var o=String(!m.classList.contains('hidden'));links.forEach(function(a){a.setAttribute('aria-expanded',o)})}).observe(m,{attributes:true,attributeFilter:['class']});
var c=document.querySelector('header a[href="panier.html"]');if(c&&document.body.getAttribute('data-nova')==='panier')c.setAttribute('aria-current','page');
})();