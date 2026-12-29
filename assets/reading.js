'use strict';
(() => {
  const one = (s, where = document) => where.querySelector(s);
  const all = (s, where = document) => Array.from(where.querySelectorAll(s));
  const outline = one('.rail details');
  if (outline) {
    const mobile = window.matchMedia('(max-width: 970px)');
    const collapse = () => { outline.open = !mobile.matches; };
    collapse();
    mobile.addEventListener('change', collapse);
    outline.addEventListener('click', e => {if (mobile.matches && e.target.closest('a')) outline.open = false;});
  }
  const jump = () => {
    const id = location.hash.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({block:'start',behavior:'instant'});
  };
  const initial = location.hash;
  let moved = false;
  ['wheel','touchstart','keydown','pointerdown'].forEach(k =>
    window.addEventListener(k, () => {moved = true;}, {once:true,passive:true}));
  const search = one('form.search');
  const normalized = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[–—−-]/g,' ').replace(/\s+/g,' ').trim();
  if (search && window.citations) {
    search.hidden = false;
    const query = one('#query'), vol = one('#volume'), cat = one('#category');
    const count = one('#count'), match = one('#match');
    const groups = all('.results').map(node => ({
      node, vol:node.dataset.volume,
      rows:all('li',node).map(r => ({
        el:r, cat:r.dataset.cat, href:one('a',r).getAttribute('href'),
        text:normalized([one('h2',node).textContent,r.dataset.section,...all('a > span',r).map(c => c.textContent)].join(' '))
      }))
    }));
    const filter = () => {
      const raw = normalized(query.value);
      const key = raw.replace(/\s/g,'').replace(/^eq\.?(?=[(\d])/,'equation').replace(/^section/,'§').replace(/^equation\((\d+\.\d+\.\d+)\)$/,'($1)');
      let dest = Object.prototype.hasOwnProperty.call(window.citations,key) && window.citations[key];
      if (typeof dest === 'string') dest = window.citations[dest];
      const terms = raw.split(' ').filter(Boolean);
      let total = 0;
      groups.forEach(g => {
        let n = 0;
        const eligible = !vol.value || vol.value === g.vol;
        g.rows.forEach(row => {
          const show = eligible && (!cat.value || row.cat === cat.value) &&
            ((dest && dest[1] === row.href) || terms.every(w => row.text.includes(w)));
          row.el.hidden = !show;
          if (show) n++;
        });
        g.node.hidden = !n; total += n;
      });
      count.textContent = total ? (total.toLocaleString('en')+(total === 1 ? ' entry' : ' entries')) : (dest ? '' : 'No entries. Try a shorter term.');
      match.replaceChildren();
      if (dest) {
        const a = document.createElement('a');
        a.href = dest[1];a.textContent = 'Go to '+dest[0]+' →';match.append(a);
      }
    };
    search.addEventListener('input',filter);
    search.addEventListener('reset',() => setTimeout(() => {filter();query.focus();},0));
    search.addEventListener('submit',e => {
      e.preventDefault();filter();
      const link = one('a',match) || one('.results:not([hidden]) li:not([hidden]) a');
      if(link) link.click();
    });
    filter();
  }
  let bad = 0;
  if (window.katex) {
    const opts = {
      throwOnError:true,strict:false,output:'htmlAndMathml',
      trust: ctx => ctx.command === '\\href' && /^(?:[a-z0-9-]+\.html)?#[a-z0-9-]+$/.test(ctx.url)
    };
    for (const el of document.getElementsByClassName('math')) {
      const tex = el.textContent.replace(/\\(begin|end)\{split\}/g,'\\$1{aligned}')
          .replace(/\\fint(?![a-zA-Z])/g,'\\mathop{\\rlap{\\kern0.15em-}\\int}\\nolimits');
      try { katex.render(tex,el,{...opts,displayMode:el.classList.contains('block')}); }
      catch (e) {bad++;el.classList.add('math-error');console.error(e.message,tex);}
    }
    document.documentElement.classList.add('typeset');
  }
  document.documentElement.dataset.mathErrors = String(bad);
  const resize = () => {
    const blocks = all('.display .block, .tablewrap, pre');
    const sizes = blocks.map(x => x.scrollWidth > x.clientWidth + 2);
    blocks.forEach((x,i) => {
      if (sizes[i]) {
        x.setAttribute('tabindex','0');
        x.classList.add('wide');
      } else {
        x.removeAttribute('tabindex');x.classList.remove('wide');
      }
    });
  };
  let job;
  window.addEventListener('resize',() => {clearTimeout(job);job=setTimeout(resize,120);});
  const finish = () => {
    resize();
    if (!moved && initial === location.hash) jump();
    document.documentElement.dataset.loaded = 'true';
  };
  if (document.fonts) {
    document.body.getBoundingClientRect();
    document.fonts.ready.then(finish);
  } else finish();
})();
