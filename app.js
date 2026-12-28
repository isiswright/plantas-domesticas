/* Raiz & Lar — catálogo, filtros, favoritos e idioma. */
const $ = (selector) => document.querySelector(selector);
const cards = $('#cards');
const dialog = $('#plant-dialog');
const languageSelector = $('#language-selector');
const store = {
  get(key){ try { return localStorage.getItem(key); } catch (_) { return null; } },
  set(key,value){ try { localStorage.setItem(key,value); } catch (_) {} }
};

/* ---------- Idioma ---------- */
const LANGS = ['pt','en','es'];
let lang = LANGS.includes(store.get('raizelar-lang')) ? store.get('raizelar-lang') : 'pt';
const t = (text) => window.UI_TEXT[lang]?.[text] || text;
const info = (p) => p[lang] || p.pt;

// Guarda o texto original em português de cada parte fixa da página.
const staticParts = [];
(function collect(){
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, text = node.nodeValue.trim();
    if (!text || node.parentElement.closest('script,style,#cards,#dialog-body,#count,#language-selector')) continue;
    const raw = node.nodeValue;
    staticParts.push(() => { node.nodeValue = raw.replace(text, () => t(text)); });
  }
  document.querySelectorAll('[aria-label],[placeholder],meta[name="description"]').forEach(el => {
    ['aria-label','placeholder','content'].forEach(attr => {
      const text = el.getAttribute(attr);
      if (text) staticParts.push(() => el.setAttribute(attr, t(text)));
    });
  });
  const title = document.title;
  staticParts.push(() => { document.title = t(title); });
})();

function setLanguage(value){
  lang = value;
  store.set('raizelar-lang', value);
  document.documentElement.lang = value === 'pt' ? 'pt-BR' : value;
  languageSelector.value = value;
  staticParts.forEach(update => update());
  render();
}

/* ---------- Favoritos ---------- */
let favorites = new Set();
try { favorites = new Set(JSON.parse(store.get('raizelar-favorites') || '[]')); } catch (_) {}
const saveFavorites = () => store.set('raizelar-favorites', JSON.stringify([...favorites]));

/* ---------- Catálogo ---------- */
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const petLabel = (p) => t(p.pets === 'safe' ? '♡ Não tóxica*' : '⚠ Tóxica para pets');
const lightNames = {indireta:'Luz indireta',baixa:'Pouca luz',direta:'Luz direta'};
const lightText = (p) => p.light.map(l => t(lightNames[l])).join(' ' + t('ou') + ' ');
const roomText = (p) => p.environment.map(t).join(', ');
const photo = (p,className) => '<img class="' + className + '" src="' + escapeHtml(p.photo) + '" alt="' + escapeHtml(info(p).name) + ' (' + escapeHtml(p.scientific) + ')" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'"/>';

function matches(p){
  const query = normalize($('#search').value.trim());
  const env = $('#environment').value, light = $('#light').value, pet = $('#pets').value;
  // A busca aceita o nome em qualquer um dos três idiomas, com ou sem acento.
  return (!query || normalize([p.pt.name,p.en.name,p.es.name,p.scientific].join(' ')).includes(query))
    && (!env || p.environment.includes(env))
    && (!light || p.light.includes(light))
    && (!pet || p.pets === pet)
    && (!$('#favorites-only').checked || favorites.has(p.id));
}

function card(p){
  const i = info(p), fav = favorites.has(p.id);
  return `<article class="plant-card"><div class="card-art" style="--plant-bg:${p.color}">${photo(p,'plant-photo')}<span class="plant-emoji" style="display:none" aria-hidden="true">${p.emoji}</span><button type="button" class="heart ${fav?'active':''}" data-favorite="${p.id}" aria-label="${t(fav?'Remover dos favoritos':'Adicionar aos favoritos')}: ${escapeHtml(i.name)}" aria-pressed="${fav}">${fav?'♥':'♡'}</button></div><div class="card-body"><span class="pet-tag ${p.pets}">${petLabel(p)}</span><h3>${escapeHtml(i.name)}</h3><p class="scientific">${escapeHtml(p.scientific)}</p><p class="card-description">${escapeHtml(i.description)}</p><div class="card-meta"><span>☀ ${lightText(p)}</span><span>⌂ ${roomText(p)}</span></div><button type="button" class="details-button" data-detail="${p.id}">${t('Ver cuidados')} <span aria-hidden="true">↗</span></button></div></article>`;
}

function render(){
  const results = window.PLANTS.filter(matches);
  $('#count').textContent = results.length + ' ' + t(results.length === 1 ? 'planta encontrada' : 'plantas encontradas');
  $('#empty').hidden = results.length > 0;
  cards.innerHTML = results.map(card).join('');
}

function showDetails(id){
  const p = window.PLANTS.find(p => p.id === id); if (!p) return;
  const i = info(p);
  const row = (label,text) => '<div><strong>' + t(label) + '</strong><p>' + escapeHtml(text) + '</p></div>';
  $('#dialog-body').innerHTML = `<div class="dialog-art" style="--plant-bg:${p.color}">${photo(p,'dialog-photo')}<span style="display:none" aria-hidden="true">${p.emoji}</span></div><div class="dialog-text"><span class="pet-tag ${p.pets}">${petLabel(p)}</span><h2 id="dialog-title">${escapeHtml(i.name)}</h2><p class="scientific">${escapeHtml(p.scientific)}</p><p>${escapeHtml(i.description)}</p><div class="detail-list">${row('☀ Iluminação',lightText(p))}${row('💧 Rega',i.water)}${row('◈ Solo',i.soil)}${row('✳ Manutenção',i.care)}${row('⌂ Ambientes',roomText(p))}</div><p class="modal-note">${t('Informações educativas. Confira a identificação e a toxicidade da espécie antes de introduzi-la em casas com animais.')}</p></div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
}

/* ---------- Eventos ---------- */
$('#search').addEventListener('input', render);
['#environment','#light','#pets','#favorites-only'].forEach(s => $(s).addEventListener('change', render));
$('#clear').addEventListener('click', () => {
  ['#search','#environment','#light','#pets'].forEach(s => { $(s).value = ''; });
  $('#favorites-only').checked = false;
  render();
});
cards.addEventListener('click', (event) => {
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) {
    const id = favorite.dataset.favorite;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    saveFavorites(); render(); return;
  }
  const detail = event.target.closest('[data-detail]');
  if (detail) showDetails(detail.dataset.detail);
});
$('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
languageSelector.addEventListener('change', (event) => setLanguage(event.target.value));

setLanguage(lang);
