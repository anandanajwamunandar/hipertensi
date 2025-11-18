// Interaktivitas terpusat: tema, high-contrast, year, smooth scroll, to-top, accordion, search, reveal
document.addEventListener('DOMContentLoaded', function(){
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const hcBtn = document.getElementById('hcToggle');
  const toTop = document.getElementById('toTop');

  // ==== Theme toggle (dark/light) ====
  try {
    const saved = localStorage.getItem('theme');
    if(saved === 'dark') {
      root.classList.add('dark');
      if(themeBtn){ themeBtn.textContent = '☀️'; themeBtn.setAttribute('aria-pressed','true'); }
    }
  } catch(e){ /* ignore storage errors */ }

  if(themeBtn){
    themeBtn.addEventListener('click', function(){
      const isDark = root.classList.toggle('dark');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch(e){}
    });
  }

  // ==== High-contrast toggle ====
  if(hcBtn){
    // reflect current
    if(root.classList.contains('high-contrast')) hcBtn.textContent = '◼︎';
    hcBtn.addEventListener('click', function(){
      const isOn = root.classList.toggle('high-contrast');
      hcBtn.textContent = isOn ? '◼︎' : '⚫︎';
      // do not persist permanently (user can toggle back)
    });
  }

  // ==== Dynamic year ====
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // ==== Smooth scroll for internal links ====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });

  // ==== To-top button show/hide & action ====
  const checkToTop = () => {
    if(window.scrollY > 300) toTop.style.display = 'block';
    else toTop.style.display = 'none';
  };
  window.addEventListener('scroll', checkToTop);
  checkToTop();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ==== Accordion logic ====
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      // close all siblings
      document.querySelectorAll('.accordion-btn').forEach(b => {
        b.setAttribute('aria-expanded','false');
        const p = b.nextElementSibling;
        if(p && p.classList.contains('accordion-panel')) p.style.display = 'none';
      });
      if(!open){
        btn.setAttribute('aria-expanded','true');
        const panel = btn.nextElementSibling;
        if(panel && panel.classList.contains('accordion-panel')) panel.style.display = 'block';
      }
    });
  });

  // ==== Search (simple in-page) ====
  const searchBox = document.getElementById('searchBox');
  const results = document.getElementById('searchResult');
  if(searchBox && results){
    searchBox.addEventListener('input', () => {
      const q = searchBox.value.trim().toLowerCase();
      if(q.length < 3){
        results.textContent = "";
        return;
      }
      // Search headings and paragraphs for matches and show context
      const nodes = Array.from(document.querySelectorAll('main .card, main h2, main p, main li, main dt, main dd'));
      const matches = [];
      nodes.forEach(n => {
        const text = n.innerText || "";
        if(text.toLowerCase().includes(q)) {
          const snippet = text.replace(/\s+/g, ' ').trim().slice(0, 160);
          const title = n.closest('.card') ? (n.closest('.card').querySelector('h2') ? n.closest('.card').querySelector('h2').innerText : '') : '';
          matches.push({title, snippet});
        }
      });
      if(matches.length === 0){
        results.textContent = `Tidak ditemukan hasil untuk '${q}'.`;
      } else {
        // show up to 6 matches
        results.innerHTML = `<strong>${matches.length}</strong> hasil.`;
        const ul = document.createElement('ul');
        matches.slice(0,6).forEach(m => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${m.title}</strong> — ${m.snippet}...`;
          ul.appendChild(li);
        });
        // replace text with list
        results.innerHTML = '';
        results.appendChild(ul);
      }
    });
  }

  // ==== Reveal on scroll (IntersectionObserver) ====
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.card, .hero').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // small safety: handle missing images gracefully (done via onerror in HTML for profil)
});