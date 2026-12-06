// Language toggle (English / Arabic), mobile menu and screenshot lightbox.
(function () {
  const root = document.documentElement;
  const langBtn = document.getElementById('langBtn');
  const translatable = document.querySelectorAll('[data-ar]');

  translatable.forEach((el) => { el.dataset.en = el.innerHTML; });

  function setLang(lang) {
    const ar = lang === 'ar';
    translatable.forEach((el) => { el.innerHTML = ar ? el.dataset.ar : el.dataset.en; });
    root.lang = ar ? 'ar' : 'en';
    root.dir = ar ? 'rtl' : 'ltr';
    langBtn.textContent = ar ? 'English' : 'عربي';
    document.title = ar ? 'أشرف الصعيدي · مطور Odoo' : 'Ashraf Elseidy · Odoo Developer';
    try { localStorage.setItem('lang', lang); } catch (e) { /* storage may be blocked */ }
  }

  langBtn.addEventListener('click', () => setLang(root.lang === 'ar' ? 'en' : 'ar'));

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* ignore */ }
  const wanted = new URLSearchParams(location.search).get('lang') || saved;
  if (wanted === 'ar') setLang('ar');

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Lightbox for project screenshots
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<img alt="">';
  document.body.appendChild(box);
  document.querySelectorAll('.shot img').forEach((img) => {
    img.addEventListener('click', () => {
      box.firstChild.src = img.src;
      box.firstChild.alt = img.alt;
      box.classList.add('open');
    });
  });
  box.addEventListener('click', () => box.classList.remove('open'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') box.classList.remove('open'); });
})();

// Module file tabs (manifest / README)
(function () {
  const tabs = document.querySelectorAll('.cw-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        document.getElementById('pane-' + t.dataset.tab).hidden = !on;
      });
    });
  });
})();
