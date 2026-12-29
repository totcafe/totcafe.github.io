'use strict';
(() => {
  const $ = (selector, base = document) => base.querySelector(selector);
  const $$ = (selector, base = document) => [...base.querySelectorAll(selector)];
  const root = document.documentElement;
  const search = $('#search');
  const rail = $('.categories');
  const catalog = $('#catalog');
  const modal = $('#dialog');
  const panel = $('#panel');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const save = (key, value) => { try { localStorage.setItem('tot:' + key, JSON.stringify(value)); } catch {} };
  const read = (key, initial) => {
    try { return JSON.parse(localStorage.getItem('tot:' + key)) ?? initial; } catch { return initial; }
  };
  const icon = name => `<svg class="ico ${name}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
  const copy = {
    menu: ['المنيو','Menu'], explore: ['اكتشف المنيو','Explore menu'], favorites: ['المفضلة','Favourites'],
    contact: ['تواصل معنا','Contact us'], clear: ['مسح البحث','Clear search'], whatsapp: ['واتساب','WhatsApp'],
    search: ['ابحث في المنيو…','Search the menu…'], filter: ['الأقسام والترتيب','Categories & sorting'],
    previous: ['السابق','Previous'], next: ['التالي','Next'], close: ['إغلاق','Close'], top: ['الرجوع للأعلى','Back to top'],
    winter: ['اختيارات الشتا','Winter favourites'], all: ['الكل','All'], allMenu: ['كل المنيو','Full menu'],
    notice: ['الأسعار بالجنيه المصري. الصور للتوضيح وقد يختلف شكل التقديم.','Prices are in EGP. Photos are illustrative and presentation may vary.'],
    light: ['الوضع الفاتح','Light mode'], dark: ['الوضع الليلي','Dark mode'], pause: ['إيقاف حركة الثلج','Pause snowfall'], play: ['تشغيل حركة الثلج','Start snowfall'],
    add: ['حفظ في المفضلة','Save to favourites'], remove: ['إزالة من المفضلة','Remove from favourites'],
    empty: ['لسه مفيش أصناف محفوظة','No favourites yet'], hint: ['اضغط على القلب جنب أي صنف عشان تلاقيه هنا.','Tap the heart on any item to save it here.'],
    noResults: ['ملقيناش نتائج','No results found'], try: ['جرّب اسم تاني أو اختار قسم مختلف.','Try a different name or choose another category.'],
    results: ['نتائج البحث','Search results'], ask: ['اسأل عن السعر','Ask for price'], egp: ['ج.م','EGP'],
    call: ['اتصل بنا','Call us'], order: ['ترتيب العرض','Sort by'], regular: ['ترتيب المنيو','Menu order'],
    low: ['الأقل سعرًا','Lowest price'], high: ['الأعلى سعرًا','Highest price'], groups: ['الأقسام','Categories'],
    apply: ['عرض النتائج','Show results'], reset: ['إعادة ضبط','Reset'], more: ['عرض الكل','View all'],
    ready: ['تصفح المنيو','Browse menu'],
    presentation: ['الصورة للتوضيح وقد يختلف شكل التقديم.','Photo for illustration. Presentation may vary.']
  };
  let lang = root.lang;
  const t = key => copy[key][lang === 'ar' ? 0 : 1];
  const bidi = (ar,en) => lang === 'ar' ? ar : en;
  const smooth = () => reduce.matches ? 'instant' : 'smooth';
  const all = { id:'all', ar:'الكل', en:'All', icon:'all' };
  const categories = [all,...MENU];
  const category = id => categories.find(c => c.id === id);
  const winterIds = [19,128,35,9,121,14,10,129,15,31,130,33];
  const aliases = {
    67:'سانشاين',65:'موهيتو مخيطو',69:'شيري كولا',155:'شوجر فري بدون سكر sugar free',
    1:'تركية تركي',2:'تركية ديبل',3:'فرنسية',6:'اسبرسو',7:'اسبرسو',8:'امريكانو americano',11:'ميكاتو mikato',12:'ميكاتو mikato',14:'ميكاتو mikato',
    18:'شوكولاتة ساخنة شوكولاته هوت شوكلت',19:'شوكولاتة ساخنة شوكولاته هوت شوكلت مارشميللو',21:'لاتيه اسباني سبانيش',26:'ابريق شاي',73:'موكا مثلجة',74:'لاتيه مثلج',75:'شوكولاتة مثلجة',77:'شاي مثلج',78:'ايس سبانش لاتيه spanish latte سبانيش',79:'لاتيه كراميل مثلج',128:'المخمل الاحمر',129:'التوت الازرق'
  };
  const normalize = text => text.replace(/ريدبول/g,'ريد بول').replace(/redbull/ig,'red bull').normalize('NFD').toLowerCase()
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670ـ]/g,'').replace(/[ىي]/g,'ي').replace(/ة/g,'ه')
    .replace(/مايتشا/g,'ماتشا').replace(/بووبا/g,'بوبا').replace(/booba/g,'boba')
    .replace(/[^a-z0-9\u0621-\u064a]+/g,' ').trim();
  const products = MENU.flatMap(group => group.items.map(item => ({
    ...item, group,
    keywords: normalize([item.ar,item.en,item.detailAr,item.detailEn,group.ar,group.en,aliases[item.id]].join(' '))
  })));
  const byId = new Map(products.map(item => [item.id,item]));
  const winter = winterIds.map(id => byId.get(id)).filter(Boolean);
  const saved = read('hearts',[]);
  const hearts = new Set(Array.isArray(saved) ? saved.filter(id => byId.has(id)) : []);
  let selected = 'all', sort = 'regular', favorites = false, previewItems = [], previewId = null;
  let visible = products;
  let scrolling;
  const money = item => item.price == null
    ? `<span class="ask">${t('ask')}</span>`
    : `<span class="price"><bdi>${item.price}</bdi> <small>${t('egp')}</small></span>`;
  const picture = item => '' + item.id + '.webp';
  const heartLabel = item => t(hearts.has(item.id) ? 'remove' : 'add') + ' · ' + item[lang];
  const heart = item => `<button type="button" class="heart-button icon-button" data-heart="${item.id}"
    aria-label="${heartLabel(item)}" aria-pressed="${hearts.has(item.id)}">${icon('heart')}</button>`;

  const loader = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const image = entry.target;
      image.src = image.dataset.src;
      loader.unobserve(image);
    }
  }, {rootMargin:'270px 80px'}) : null;

  function card(item) {
    return `<article class="product">
      <button type="button" class="view" data-item="${item.id}">
        <span class="photo"><img decoding="async" data-src="${picture(item)}" width="400" height="400" alt=""></span>
        <span class="info"><span class="product-name">${item[lang]}</span>${money(item)}</span>
      </button>${heart(item)}
    </article>`;
  }
  function heading(name, image, actions = '') {
    return `<div class="section-heading"><h2>${icon(image)}<span>${name}</span></h2><span class="rule"></span>${actions}</div>`;
  }
  function more(id) {
    return `<button class="more" data-category="${id}">${t('more')}${icon('forward')}</button>`;
  }
  function groupBlock(group, items, actions = '') {
    return `<section class="block">${heading(group[lang],group.icon,actions)}
      <div class="grid">${items.map(card).join('')}</div></section>`;
  }
  function collection() {
    const arrows = `<div class="arrows">
      <button class="icon-button" data-step="-1" aria-label="${t('previous')}">${icon('back')}</button>
      <button class="icon-button" data-step="1" aria-label="${t('next')}">${icon('forward')}</button>
    </div>`;
    return `<section class="block picks">${heading(t('winter'),'snow',arrows)}
      <div class="showcase">${winter.map(card).join('')}</div></section>`;
  }
  function setArrows(el, near, far, hide) {
    const offset = Math.abs(el.scrollLeft);
    for (const [button, off] of [[near,offset < 3],[far,el.scrollWidth - el.clientWidth - offset < 3]]) {
      if (hide) button.hidden = off;
      else button.disabled = off;
    }
  }
  function arrows() {
    setArrows(rail, $('.near'),$('.far'),true);
    const el = $('.showcase');
    if (el) setArrows(el,$('[data-step="-1"]'),$('[data-step="1"]'),false);
  }
  function move(el, step, width) {
    el.scrollBy({left:width * step * bidi(-1,1),behavior:smooth()});
  }
  function revealCategory() {
    const btn = $('[aria-pressed="true"]',rail);
    if (!btn) return;
    const r = rail.getBoundingClientRect(), b = btn.getBoundingClientRect();
    if (b.left < r.left + 42 || b.right > r.right - 42)
      rail.scrollLeft += (b.left + b.right - r.left - r.right) / 2;
  }
  function updateCount() {
    $('#count').hidden = !hearts.size;
    $('#count').textContent = hearts.size;
  }
  function render() {
    const query = normalize(search.value);
    const words = query.split(' ').filter(Boolean);
    const group = category(selected);
    const isFull = !favorites && selected === 'all' && !query && sort === 'regular';
    visible = products.filter(item => (!favorites || hearts.has(item.id)) &&
      (selected === 'all' || item.group.id === selected) &&
      words.every(word => item.keywords.includes(word)));
    if (sort !== 'regular') visible.sort((a,b) => {
      if (a.price == null || b.price == null) return Number(a.price == null) - Number(b.price == null);
      return sort === 'low' ? a.price - b.price : b.price - a.price;
    });
    $('#clear').hidden = !search.value;
    $('#filter').classList.toggle('marked',sort !== 'regular');
    $('#likes').classList.toggle('current', favorites);
    $('#likes').setAttribute('aria-pressed', String(favorites));
    $('#menuLink').classList.toggle('current',!favorites);
    $$('.chip',rail).forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.category === selected)));
    $('#results').textContent = t('results') + ' ' + visible.length;
    loader?.disconnect();
    let html = '';
    if (isFull) {
      html = collection() + MENU.map(section =>
        groupBlock(section,section.id === 'energy-drinks' ? section.items : section.items.slice(0,4),section.id !== 'energy-drinks' && section.items.length > 4 ? more(section.id) : '')).join('');
    } else {
      const title = favorites ? t('favorites') : query ? t('results') : selected === 'all' ? t('allMenu') : group[lang];
      const titleIcon = favorites ? 'heart' : query ? 'search' : group.icon;
      html = `<section class="block">${heading(title,titleIcon,`<button class="more" data-reset>${t('allMenu')}${icon('all')}</button>`)}`;
      if (!visible.length) {
        const empty = favorites && !hearts.size;
        html += `<div class="empty">${icon(empty?'heart':'cross')}<h3>${t(empty?'empty':'noResults')}</h3>
          <p>${t(empty?'hint':'try')}</p><button type="button" class="solid" data-reset>${t('ready')}</button></div>`;
      } else {
        html += `<div class="grid">${visible.map(card).join('')}</div>`;
      }
      html += '</section>';
    }
    catalog.innerHTML = html;
    $$('#catalog img').forEach(img => {
      if (loader) loader.observe(img);
      else { img.loading = 'lazy'; img.src = img.dataset.src; }
    });
    $('.showcase')?.addEventListener('scroll',arrows,{passive:true});
    arrows();
  }
  function showMenu(force = true) {
    const y = $('#menu').getBoundingClientRect().top;
    if (force || y < -1) {
      if (Math.abs(y) > 1) $('#menu').scrollIntoView({behavior:force ? smooth() : 'instant'});
    }
  }
  function choose(id, {likes = false, order = 'regular', keepText = false, scroll = true} = {}) {
    favorites = likes;
    selected = category(id)?.id || 'all';
    sort = order;
    if (!keepText) search.value = '';
    render();
    revealCategory();
    arrows();
    if (scroll) showMenu();
  }
  function setHeart(id) {
    const item = byId.get(id);
    if (hearts.has(id)) hearts.delete(id);
    else hearts.add(id);
    save('hearts',[...hearts]);
    updateCount();
    document.querySelectorAll(`[data-heart="${id}"]`).forEach(btn => {
      btn.setAttribute('aria-pressed', String(hearts.has(id)));
      btn.setAttribute('aria-label', heartLabel(item));
      const label = $('span',btn);
      if (label) label.textContent = t(hearts.has(id) ? 'remove' : 'add');
    });
    if (favorites) render();
  }
  function openSheet(type, contents) {
    modal.className = type;
    panel.innerHTML = contents;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  function preview(id) {
    const item = byId.get(id);
    const detail = bidi(item.detailAr,item.detailEn);
    const canBrowse = previewItems.length > 1;
    previewId = id;
    openSheet('product-sheet',`
      <div class="preview">
        <img src="${picture(item)}" alt="${item[lang]}" width="400" height="400">
        ${canBrowse ? `<button type="button" class="icon-button prev" data-turn="-1" aria-label="${t('previous')}">${icon('back')}</button>
        <button type="button" class="icon-button next" data-turn="1" aria-label="${t('next')}">${icon('forward')}</button>` : ''}
      </div>
      <div class="product-details">
        <div class="kicker">${icon(item.group.icon)} ${item.group[lang]}</div>
        <div class="title-row"><h2 id="dialogTitle">${item[lang]}</h2>${money(item)}</div>
        ${detail ? `<p>${detail}</p>` : ''}
        <button class="save-button" type="button" data-heart="${id}" aria-label="${heartLabel(item)}" aria-pressed="${hearts.has(id)}">${icon('heart')}<span>${t(hearts.has(id)?'remove':'add')}</span></button>
        <small>${t('presentation')}</small>
      </div>`);
  }
  function turn(step) {
    const index = previewItems.findIndex(item => item.id === previewId);
    const next = (index + step + previewItems.length) % previewItems.length;
    const focused = document.activeElement.dataset.turn;
    preview(previewItems[next].id);
    if (focused) $(`[data-turn="${focused}"]`,panel).focus({preventScroll:true});
  }
  function filters() {
    const option = (name,value,label,active) => `<label>
      <input type="radio" name="${name}" value="${value}" ${active ? 'checked' : ''}>
      <span>${label}</span></label>`;
    openSheet('filter-sheet',`<form id="options">
      <h2 id="dialogTitle">${t('filter')}</h2>
      <fieldset class="orders"><legend>${t('order')}</legend>
        ${['regular','low','high'].map(value => option('order',value,t(value),sort===value)).join('')}
      </fieldset>
      <fieldset class="groups"><legend>${t('groups')}</legend>
        ${categories.map(c => option('cat',c.id,icon(c.icon)+c[lang],selected===c.id)).join('')}
      </fieldset>
      <div class="form-actions"><button type="button" data-defaults>${t('reset')}</button><button type="submit" class="solid">${t('apply')}</button></div>
    </form>`);
  }
  function contact() {
    openSheet('contact-sheet',`<img src="tot.webp" width="95" height="78" alt="TOT CAFÉ">
      <h2 id="dialogTitle">${t('contact')}</h2>
      <bdi dir="ltr">015 0015 1707</bdi>
      <div class="contact-options">
        <a href="tel:+201500151707" class="solid">${icon('phone')}${t('call')}</a>
        <a href="https://wa.me/201500151707" rel="noopener" target="_blank" class="solid">${icon('whatsapp')}${t('whatsapp')}</a>
      </div>`);
  }
  const snow = $('.snow');
  let paused = read('paused',reduce.matches);
  function motion() {
    const btn = $('#animate');
    btn.setAttribute('aria-label',t(paused?'play':'pause'));
    btn.innerHTML = icon(paused?'play':'pause');
    snow.classList.toggle('paused',paused);
  }
  function theme() {
    const isDark = root.dataset.theme === 'dark';
    $('#mode').innerHTML = icon(isDark?'sun':'moon');
    $('#mode').setAttribute('aria-label',t(isDark?'light':'dark'));
    $('meta[name="theme-color"]').content = isDark ? '#201719' : '#fffaf2';
  }
  function translate() {
    root.lang = lang;
    root.dir = bidi('rtl','ltr');
    document.title = bidi('totcafe • منيو توت كافيه','totcafe • TOT CAFÉ Menu');
    $('#headline').innerHTML = bidi('<span>الشتا أحلى</span> <span>مع توت</span>','<span>Cosy up</span> <span>with TOT</span>');
    $$('[data-copy]').forEach(el => el.textContent = t(el.dataset.copy));
    $$('[data-label]').forEach(el => el.setAttribute('aria-label',t(el.dataset.label)));
    $('#languageName').textContent = bidi('EN','عربي');
    $('#language').setAttribute('aria-label',bidi('EN · English','عربي · العربية'));
    search.placeholder = t('search');
    search.setAttribute('aria-label',t('search'));
    $('.tools').setAttribute('aria-label',t('menu'));
    rail.innerHTML = categories.map(group =>
      `<button type="button" class="chip" data-category="${group.id}">${icon(group.icon)}${group[lang]}</button>`
    ).join('');
    theme();
    motion();
    render();
    rail.scrollLeft = 0;
    revealCategory();
    arrows();
  }
  function setup() {
    $$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
    const flakes = document.createDocumentFragment();
    for (let i = 0; i < 44; i++) {
      const flake = document.createElement('i');
      const size = 1.6 + Math.random()*3.6;
      flake.style.cssText = `left:${Math.random()*100}%;width:${size}px;animation-duration:${14-size*1.35}s;animation-delay:-${Math.random()*15}s;opacity:${0.35+Math.random()*0.55}`;
      flakes.append(flake);
    }
    snow.append(flakes);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => snow.classList.toggle('offscreen',!entry.isIntersecting)).observe($('.hero'));
    }
    updateCount();
    translate();
    if (category(location.hash.slice(1))) choose(location.hash.slice(1));
  }
  $('#animate').onclick = () => { paused = !paused; save('paused',paused); motion(); };
  reduce.addEventListener('change', () => { paused = reduce.matches; motion(); });
  $('#language').onclick = () => {
    lang = bidi('en','ar');
    try { localStorage.setItem('tot:lang',lang); } catch {}
    translate();
    showMenu(false);
  };
  $('#mode').onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('tot:theme',root.dataset.theme); } catch {}
    theme();
  };
  $('#likes').onclick = () => choose('all',{likes:!favorites});
  $('#menuLink').onclick = $('.cta').onclick = event => { event.preventDefault(); choose('all'); };
  $('#toTop').onclick = () => window.scrollTo({top:0,behavior:smooth()});
  $('#filter').onclick = filters;
  $('[data-contact]').onclick = contact;
  $('.near').onclick = () => move(rail,-1,rail.clientWidth*.76);
  $('.far').onclick = () => move(rail,1,rail.clientWidth*.76);
  rail.addEventListener('scroll',arrows,{passive:true});
  search.onfocus = () => { if ($('#menu').getBoundingClientRect().top > 8) showMenu(); };
  search.oninput = () => {
    if (selected !== 'all') selected = 'all';
    render();
    revealCategory();
    showMenu(false);
  };
  search.onkeydown = e => { if (e.key === 'Enter') { search.blur(); showMenu(); } };
  $('#clear').onclick = () => { search.value = ''; render(); showMenu(false); search.focus({preventScroll:true}); };
  modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
  modal.onclose = () => { previewId = null; panel.replaceChildren(); };
  modal.addEventListener('keydown', event => {
    if (!previewId || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    turn((event.key === 'ArrowLeft'?1:-1)*bidi(1,-1));
  });
  let touch;
  modal.addEventListener('touchstart',event => {
    touch = event.target.closest('.preview') && event.touches.length === 1 ? event.touches[0] : null;
  },{passive:true});
  modal.addEventListener('touchend',event => {
    if (!touch || !previewId) return;
    const end = event.changedTouches[0], dx = end.clientX - touch.clientX;
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-touch.clientY)*1.5) turn(Math.sign(dx)*bidi(1,-1));
    touch = null;
  },{passive:true});
  panel.onsubmit = event => {
    event.preventDefault();
    const data = new FormData(event.target);
    modal.close();
    choose(data.get('cat'),{order:data.get('order'),likes:favorites,keepText:true});
  };
  document.addEventListener('click', event => {
    const el = event.target.closest('button');
    if (!el) return;
    const d = el.dataset;
    if (d.heart) setHeart(+d.heart);
    else if (d.item) {
      previewItems = el.closest('.showcase') ? winter : visible;
      preview(+d.item);
    } else if (d.turn) turn(+d.turn);
    else if (d.category) choose(d.category,{likes:favorites,order:sort});
    else if (d.step) {
      const track = $('.showcase');
      move(track,+d.step,track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap));
    } else if ('close' in d) modal.close();
    else if ('reset' in d) choose('all');
    else if ('defaults' in d) {
      $('#options').elements.order.value = 'regular';
      $('#options').elements.cat.value = 'all';
    }
  });
  window.addEventListener('resize',arrows);
  window.addEventListener('scroll',() => {
    if (scrolling) return;
    scrolling = requestAnimationFrame(() => {
      $('#toTop').hidden = window.scrollY < window.innerHeight;
      $('.tools').classList.toggle('stuck',$('#menu').getBoundingClientRect().top <= .5);
      scrolling = null;
    });
  },{passive:true});
  setup();
  document.fonts.ready.then(arrows);
})();
