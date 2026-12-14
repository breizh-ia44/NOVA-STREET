(function(){var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var live=document.createElement('p');live.setAttribute('role','status');live.className='sr-only';document.body.appendChild(live);
function say(t){live.textContent='';setTimeout(function(){live.textContent=t},100)}
$$('article[data-pid]').forEach(function(a){var u='fiche.html?p='+a.getAttribute('data-pid'),h=a.querySelector('h2,h3');
if(h&&!h.querySelector('a'))h.innerHTML='<a href="'+u+'">'+h.innerHTML+'</a>';
$$('button',a).forEach(function(b){if(h)b.setAttribute('aria-label','Voir '+h.textContent.trim())});
a.addEventListener('click',function(e){if(!e.target.closest('a,button'))location.href=u})});
var F=$$('[data-filter],[data-filter-type]');
F.forEach(function(b,i){b.setAttribute('aria-pressed',i?'false':'true');b.addEventListener('click',function(){F.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});setTimeout(function(){var n=$$('article[data-pid]').filter(function(a){return a.offsetParent}).length;say(n+' produits affichés')},300)})});
document.addEventListener('keydown',function(e){var r=e.target.closest&&e.target.closest('[role=radio]');if(!r)return;var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();var l=$$('[role=radio]',r.parentNode),n=l[(l.indexOf(r)+d+l.length)%l.length];n.focus();n.click()});
function inert(m,on){$$(':scope>*',document.body).forEach(function(c){if(c!==m&&c!==live)c.inert=on})}
['engagement-modal','size-guide-modal'].forEach(function(id){var m=document.getElementById(id);if(!m||m.parentNode!==document.body)return;var open=false,prev,last;
document.addEventListener('focusin',function(e){if(!m.contains(e.target))last=e.target});
new MutationObserver(function(){var o=!m.classList.contains('hidden');if(o===open)return;open=o;if(o){prev=last;inert(m,true);var b=m.querySelector('button');if(b)b.focus()}else{inert(m,false);if(prev)prev.focus()}}).observe(m,{attributes:true,attributeFilter:['class']})});
var dlg;new MutationObserver(function(){var d=$$(':scope>div',document.body).filter(function(x){return x.querySelector(':scope>[role=dialog]')})[0];if(d===dlg)return;if(d){inert(d,true);say('Ajouté au panier')}else inert(null,false);dlg=d}).observe(document.body,{childList:true});
document.addEventListener('click',function(e){if(e.target.closest('[data-act]'))setTimeout(function(){var c=document.querySelector('[aria-label^="Panier,"]');if(c)say(c.getAttribute('aria-label'))},100)},true);
})();