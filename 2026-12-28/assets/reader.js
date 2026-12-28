// Bidisk corona research record. Everything needed for reading runs locally.
(()=>{
'use strict';
const $=s=>document.querySelector(s), all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const data=window.CORONA, root=document.body.dataset.root, home=$('#home'), view=$('#view');
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const url=s=>esc(root+s);
if(!data){view.hidden=false;view.innerHTML='<h2>Library data unavailable</h2><p>Keep the assets folder with the index. The guide PDF and the proof map can be opened directly.</p>';return}
const docs=data.records, by=new Map(docs.map(d=>[d.code,d])), old=data.old+'/', title0=document.title;
const series={G:'Guide',P:'Papers',R:'Proofs',A:'Archive'}, roots={G:'guide',P:'papers',R:'drafts',A:'archive','':'search'};
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[‐‑–—]/g,'-').replace(/[\s\u00a0]+/g,' ').trim();
const uniq=a=>Array.from(new Set(a)), pad=(n,k=3)=>String(n).padStart(k,'0'), link=(href,title,cls='')=>'<a href="'+esc(href)+'"'+(cls?' class="'+cls+'"':'')+'>'+esc(title)+'</a>';
const ext=(path,text,cls='',download=false)=>'<a href="'+url(path)+'" '+(download?'download':'target="_blank" rel="noopener"')+(cls?' class="'+cls+'"':'')+'>'+esc(text)+'</a>';
const pp=(path,num)=>path+'#page='+num, here=(d,fragment='')=>'#'+d.code+fragment;
const shortLinks=ids=>'<div class="links">'+ids.map(id=>'<a href="#'+id+'" title="'+esc(by.get(id).title)+'">'+id+'</a>').join('')+'</div>';
const backHome=()=>'<a href="#home">Overview</a><span aria-hidden="true">/</span>';
const tree=(s,code)=>'<nav class="crumb" aria-label="Breadcrumb">'+backHome()+(code?link('#'+roots[s],series[s])+'<span aria-hidden="true">/</span><span>'+code+'</span>':'<span>'+esc(series[s]||s||'Search')+'</span>')+'</nav>';
const mobile=()=>matchMedia('(max-width:840px)').matches;
let returnPoint='', lastCatalog='', selectedDoc='', changeToken=0, timer, currentFilters=null;
// One small catalog plus local scripts for texts. Script tags also work from file: URLs.
const parts=new Map();
let searchCounter=0;
window.readCoronaPart=(field,items)=>{
 if(field!=='raw'&&field!=='body')throw new Error('Unrecognized text type');
 for(const [code,text] of Object.entries(items))by.get(code)[field]=text
};
function obtain(key){
 if(parts.has(key))return parts.get(key);
 const promise=new Promise((resolve,reject)=>{
   const tag=document.createElement('script');
   tag.src=root+'assets/texts/'+key+'.js';
   tag.onload=()=>{tag.remove();resolve()};
   tag.onerror=()=>{tag.remove();parts.delete(key);reject(new Error('Missing file '+key))};
   document.head.appendChild(tag)
 });
 parts.set(key,promise);
 return promise;
}
function ensureText(group,fields){
 const keys=uniq(group.flatMap(d=>fields.map(f=>d[f]===undefined&&d[f+'Part']).filter(Boolean)));
 return keys.length?Promise.all(keys.map(obtain)):null
}
function openEntry(doc,suffix,token){
 const loading=ensureText([doc],['body','raw']);
 if(!loading){showDoc(doc,suffix,token);return}
 selectedDoc='';
 setHeading(doc.code+' · '+doc.title,doc.series);
 view.innerHTML=tree(doc.series,doc.code)+'<section class="loading" role="status"><strong>'+esc(doc.title)+'</strong>Opening '+doc.code+'…</section>';
 goTop();
 loading.then(()=>{
   if(token===changeToken)showDoc(doc,suffix,token)
 }).catch(()=>{
   if(token!==changeToken)return;
   const dest=doc.series==='R'?pp(doc.book,doc.book_start):pp(doc.pdf,doc.page||1);
   view.innerHTML=tree(doc.series,doc.code)+'<section class="loading" role="alert"><strong>Unable to open '+doc.code+'</strong>Keep the assets folder next to the reader. '+ext(dest,'Open PDF')+' · '+ext(doc.source,'Source')+' · <a href="'+esc(location.hash)+'">Retry</a></section>'
 })
}
function pendingResults(f,t){
 const request=++searchCounter;
 if(!f.deep||!t.words.length)return null;
 const source=t.id?[by.get(t.id)]:docs;
 const loading=ensureText(source,['raw']);
 if(!loading)return null;
 $('#count').textContent='Searching the full text…';
 $('#entries').innerHTML='';
 return loading.then(()=>{
   if(currentFilters!==f||searchCounter!==request||!$('#q')||$('#q').value!==f.q)return false;
   return results(f)
 },()=>{
   if(currentFilters===f&&searchCounter===request){
     $('#count').textContent='Could not open all texts.';
     $('#entries').innerHTML='<div class="empty"><p>Check the assets folder or uncheck “Include full text and TeX” to search the catalog alone.</p></div>'
   }
   return false
 })
}

function setHeading(name,where){
 document.title=name?name+' · Bidisk corona':title0;
 for(const a of all('.main-nav a')){if(a.dataset.role===where)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
}
function goTop(){window.scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true})}
function curve(n){
 const ax=.31,tx=x=>(36+x*258).toFixed(2),ty=y=>(272-y*258).toFixed(2);
 const line=(x,y,s,t)=>'<line x1="'+tx(x)+'" y1="'+ty(y)+'" x2="'+tx(s)+'" y2="'+ty(t)+'"/>';
 let svg='<svg viewBox="0 0 318 302" role="img" aria-label="The sampling curve in angular coordinates on a torus. The marked vertical line meets it in '+n+' equally spaced points."><rect x="36" y="14" width="258" height="258" fill="#f6faf6" stroke="#91b8b0"/><g stroke="#d5e3dd">';
 for(let j=1;j<4;j++)svg+=line(j/4,0,j/4,1)+line(0,j/4,1,j/4);
 svg+='</g><g stroke="#087b71" stroke-width="1.7" opacity="0.93">';
 for(let j=-n;j<n;j++){let lo=Math.max(0,-j/(n+1)),hi=Math.min(1,(n-j)/(n+1));svg+=line(lo,((n+1)*lo+j)/n,hi,((n+1)*hi+j)/n)}
 svg+='</g><g stroke="#ad5028" stroke-width="1.25" stroke-dasharray="4 3">'+line(ax,0,ax,1)+'</g><g fill="#ae4a1f" stroke="#fffefa" stroke-width="1.5">';
 for(let j=0;j<n;j++)svg+='<circle cx="'+tx(ax)+'" cy="'+ty((((n+1)*ax+j)/n)%1)+'" r="4.3"/>';
 svg+='</g><g font-family="Georgia, serif" font-size="13" fill="#455f67" text-anchor="middle"><text x="23" y="278">0</text><text x="22" y="19">1</text><text x="294" y="289">1</text><text x="165" y="293">arg z / 2π</text><text transform="translate(16 143) rotate(-90)">arg w / 2π</text></g></svg>';
 $('#plot').innerHTML=svg;
 const sup=v=>String(v).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]),sub=v=>String(v).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]);
 $('#curve-label').textContent='γ'+sub(n)+'(t) = (t'+sup(n)+', t'+sup(n+1)+')';
 $('#curve-caption').textContent=n+' points over each z';$('#n-value').value=n;
}
$('#power').addEventListener('input',e=>curve(+e.target.value));curve(+$('#power').value);
function codeInput(v,prefer=''){
 const m=/^([aprg]?)(\d{1,3})$/i.exec(v);
 if(!m)return '';
 const k=m[1].toUpperCase()||prefer||(+m[2]<=98?'A':'R');
 const id=k+pad(+m[2],k==='P'||k==='G'?2:3);
 return by.has(id)?id:'';
}
// The TeX page breaks and the original PDF outlines are checked against
// each other during release. Search includes prose, commands and formulas.
function pagePieces(d){
 if(d.breaks)return d.breaks;
 const content=d.raw.split('\\begin{document}')[1].split('\\end{document}')[0].trim();
 const pieces=d.series==='A'?content.split('\\newpage'):content.split(/(?=^\\(?:pageof|head)\{)/m);
 return d.breaks=pieces.map((v,i)=>normalize(d.outline.filter(o=>o[1]===i+1).map(o=>o[0]).join(' ')+' '+v));
}
function meta(d){
 return d.info??=normalize([d.code,d.title,d.name,d.kind,d.group,d.subject,d.summary,d.keywords,d.caution,...d.tags,d.source,...d.headings.map(h=>h.title),...d.outline.map(t=>t[0])].join(' '));
}
function filters(f){
 const q=normalize(f.q), parts=q.match(/"[^"]+"|\S+/g)||[];
 let id='', words=[];
 for(let part of parts){
   if(!id&&(/^[gapr]\d{1,3}$/.test(part)||(/^\d{1,3}$/.test(part)&&parts.length===1))){
      const k=codeInput(part,f.s);if(k){id=k;continue}
   }
   let word=part.replace(/^"|"$/g,'');if(word)words.push(word);
 }
 return {q,words,id};
}
function queryMatch(d,f,t){
 if(t.id&&d.code!==t.id)return false;
 if(f.group&&d.group!==f.group||f.kind&&d.kind!==f.kind)return false;
 if(!t.words.length)return true;
 const m=meta(d);
 for(let w of t.words){
   if(!m.includes(w)&&(!f.deep||!(d.norm??=normalize(d.raw)).includes(w)))return false;
 }
 return true;
}
function matchAt(d,t,deep){
 if(!t.words.length)return {box:'',frag:''};
 const tags=d.tags.filter(label=>t.words.includes(normalize(label))||t.words.includes('('+normalize(label)+')'));
 let frag=tags.length?'-eq-'+tags[0]:'';
 let box=tags.length?'<div class="links">'+tags.slice(0,12).map(k=>link(here(d,'-eq-'+k),'('+k+')')).join('')+'</div>':'';
 if(!frag&&d.headings.length){
  const head=d.headings.find(h=>t.words.every(w=>normalize(h.title).includes(w)));
  if(head){frag='-'+head.key;box+='<div class="links">'+link(here(d,frag),head.title)+'</div>'}
 }
 if(d.pages){
   const matches=[];
   const pages=deep?pagePieces(d):Array.from({length:d.pages},(_,i)=>normalize(d.outline.filter(o=>o[1]===i+1).map(o=>o[0]).join(' ')));
   for(let i=0;i<pages.length;i++)if(t.words.every(w=>pages[i].includes(w)))matches.push(i+1);
   if(matches.length)box+='<div class="links">'+matches.slice(0,9).map(n=>ext(pp(d.pdf,n),'p. '+n)).join('')+(matches.length>9?link(here(d),'All pages'):'')+'</div>';
 }
 if(!box&&deep&&t.words.some(w=>!meta(d).includes(w))){
   const phrase=t.words.find(w=>!meta(d).includes(w)), raw=d.norm??=normalize(d.raw);
   const j=raw.indexOf(phrase);
   if(j>=0)box='<div class="hit">'+(j>50?'…':'')+esc(raw.slice(Math.max(0,j-50),j))+'<mark>'+esc(raw.slice(j,j+phrase.length))+'</mark>'+esc(raw.slice(j+phrase.length,j+phrase.length+95))+'…</div>';
 }
 return {box,frag};
}
const about={
 G:['Guide to the results','Read the 83 sections in sequence or go directly to an argument. Each section gives the hypotheses, the proof route and the point where the conclusion stops. G53 opens the latest guide. G83 compares the estimates still needed.'],
 P:['Supplementary papers','Four papers connect the December 24 collection to the new proof drafts. Open the page lists for individual arguments, the TeX sources for exact notation, or the full PDFs.'],
 R:['Working proofs','Browse 609 drafts in the order of investigation. Each group links back to the guide. Search by draft and label together, such as R609 CM2. Later qualifications appear above the original text.'],
 A:['Earlier papers','All 98 papers in the December 24 collection, with their original numbers, descriptions, sources and links to individual PDF pages. A bracketed number in a draft refers to this series.'],
 '':['Search the record','Search the guide, four supplements, 609 working proofs and 98 earlier papers. Separate words match together. Use quotation marks for a phrase. A bare number from 1 to 98 opens the corresponding archive search.']
};
const option=(v,label,selected)=>'<option value="'+esc(v)+'"'+(selected?' selected':'')+'>'+esc(label)+'</option>';
function menu(s,group,kind){
 const entries=docs.filter(d=>!s||d.series===s);
 const groups=uniq(entries.map(d=>d.group)), kinds=uniq(entries.map(d=>d.kind)).sort();
 $('#group').innerHTML=option('','All topics',!group)+groups.map(g=>option(g,g,g===group)).join('');
 $('#kind').innerHTML=option('','All types',!kind)+kinds.map(k=>option(k,k,k===kind)).join('');
}
function results(f){
 const t=filters(f), loading=pendingResults(f,t);
 if(loading)return loading;
 const allDocs=docs.filter(d=>queryMatch(d,f,t));
 const list=allDocs.filter(d=>!f.s||d.series===f.s);
 $('#filters').innerHTML=['','G','P','R','A'].map(k=>'<button type="button" data-series="'+k+'" aria-pressed="'+(k===f.s)+'">'+(series[k]||'All')+'<b>'+(k?allDocs.filter(d=>d.series===k).length:allDocs.length)+'</b></button>').join('');
 $('#count').textContent=list.length+(list.length===1?' entry':' entries')+(t.q?' found':'');
 if(!list.length){$('#entries').innerHTML='<div class="empty"><h2>No matching entries</h2><p>Try fewer words or a different series. <a href="#search">Clear all filters</a></p></div>';return}
 let out='',last='',grouped=!t.q&&!f.group&&(f.s==='G'||f.s==='R');
 if(!t.q&&f.s==='A')list.reverse();
 if(!t.q&&f.s===''&&!f.group&&!f.kind)grouped=true;
 for(const d of list){
    const key=f.s?d.group:d.series;
    if(grouped&&key!==last){
      const b=f.s==='R'?data.blocks[d.block-1]:null;
      const label=b?'R'+pad(b.lo)+'–R'+pad(b.hi)+' · ':'';
      out+='<div class="list-group"><h2>'+label+esc(f.s?key:about[d.series][0])+'</h2>'+(b?'<p>'+esc(b.description)+'</p>'+shortLinks(b.links):'')+'</div>';last=key
    }
    const match=matchAt(d,t,f.deep), dest=here(d,match.frag);
    const detail=d.pages?d.pages+' pages':d.page?(d.pdf===data.guide+'.pdf'?'Guide III p. ':d.pdf===data.secondGuide+'.pdf'?'Guide II p. ':'Guide I p. ')+d.page:d.tags.length?d.tags.length+' label'+(d.tags.length===1?'':'s'):'Draft';
    out+='<article class="result" id="result-'+d.code+'">'+link(here(d),d.code,'id')+'<div><h3>'+link(dest,d.title)+'</h3><p>'+esc(d.summary)+'</p>'+match.box+'</div><div class="side"><span class="kind">'+esc(d.kind)+'</span><small>'+(d.pdf?ext(pp(d.pdf,d.page||1),detail):detail)+'</small></div></article>';
 }
 $('#entries').innerHTML=out;
}
function routeFor(f){
 const p=new URLSearchParams();
 if(f.q)p.set('q',f.q);if(f.group)p.set('group',f.group);if(f.kind)p.set('kind',f.kind);if(!f.deep)p.set('deep','0');
 return '#'+roots[f.s]+(p.size?'?'+p.toString():'');
}
function changeResults(){
 clearTimeout(timer);const f=currentFilters;if(!f||!$('#q'))return;
 f.q=$('#q').value;f.group=$('#group').value;f.kind=$('#kind').value;f.deep=$('#deep').checked;
 const dest=routeFor(f);if(location.hash!==dest)history.replaceState(null,'',dest);
 lastCatalog=dest;return results(f)
}
function catalog(s,params){
 const f=currentFilters={s,q:params.get('q')||'',group:params.get('group')||'',kind:params.get('kind')||'',deep:params.get('deep')!=='0'};
 const [title,desc]=about[s];setHeading(title,s);
 const more=s==='G'?link('#G53','After R433')+ext(data.guide+'.pdf','Guide III')+ext(data.secondGuide+'.pdf','Guide II')+ext(data.firstGuide+'.pdf','Guide I')+link('#G83','Current gaps'):s==='P'?link('#P01','Start at P01')+ext('proof-map.md','Proof map'):s==='A'?ext(old+'index.html','December 24 index')+ext(old+'bidisk-corona-collected-notes.pdf','Collected PDF'):s==='R'?link('#R434','Start volume III')+ext(data.book+'.pdf','Proofs III')+ext(data.secondBook+'.pdf','Proofs II')+ext(data.firstBook+'.pdf','Proofs I')+ext('proof-map.md','Chronological map'):link('#G53','Latest results')+link('#G83','Remaining estimates')+link('#G02','How to use the record');
 view.innerHTML=tree(s)+'<section class="catalog-intro"><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p><div class="links">'+more+'</div></section>'+
 '<form id="find" class="search-controls" role="search"><div class="search-top"><input type="search" id="q" aria-label="Search text, equation labels and TeX" autocomplete="off" spellcheck="false" placeholder="Search by word, identifier, equation or TeX" value="'+esc(f.q)+'"><button class="plain" id="clear" type="button">Reset</button></div><div class="options"><label>Topic <select id="group"></select></label><label>Type <select id="kind"></select></label><label><input type="checkbox" id="deep"'+(f.deep?' checked':'')+'>Include full text and TeX</label></div><div class="examples">Try '+['R609 CM2','R580 PMT1','R570 DL4','R450 DW1','R261 MP1','S_z','Theorem D'].map(q=>link('#search?q='+encodeURIComponent(q),q)).join('')+'</div></form>'+
 '<nav class="filters" id="filters" aria-label="Filter by series"></nav><div class="results-head"><span id="count" role="status"></span>'+link('#files','Files and sources →')+'</div><section aria-label="Matching entries" id="entries"></section>';
 menu(s,f.group,f.kind);lastCatalog=location.hash||routeFor(f);results(f);
 $('#find').onsubmit=async e=>{e.preventDefault();const ok=await changeResults();if(ok!==false&&currentFilters===f&&all('.result').length===1){const d=$('.result h3 a');if(d)d.click()}};
 $('#q').oninput=()=>{clearTimeout(timer);timer=setTimeout(changeResults,125)};
 for(let sel of ['#group','#kind','#deep'])$(sel).onchange=changeResults;
 $('#clear').onclick=()=>{$('#q').value='';$('#group').value='';$('#kind').value='';$('#deep').checked=true;changeResults();$('#q').focus()};
 $('#filters').onclick=e=>{
   const btn=e.target.closest('[data-series]');if(!btn)return;
   changeResults();const k=btn.dataset.series;
   if(k===f.s)return;
   const newGroup=docs.some(d=>(!k||d.series===k)&&d.group===f.group)?f.group:'';
   const newKind=docs.some(d=>(!k||d.series===k)&&d.kind===f.kind)?f.kind:'';
   const dest=routeFor({...f,s:k,group:newGroup,kind:newKind});
   location.hash=dest;
 };
 goTop();if(!s&&!f.q)$('#q').focus({preventScroll:true});
 if(returnPoint&&$('#result-'+returnPoint)){$('#result-'+returnPoint).scrollIntoView({block:'center'});returnPoint=''}
}

function math(element){
 for(const x of all('.tex',element)){
   const expr=x.textContent; const block=x.classList.contains('display');
   try{
     katex.render(expr,x,{displayMode:block,strict:false,throwOnError:true,trust:false,output:'htmlAndMathml'});
   }catch(e){x.classList.add('problem');x.textContent=expr;console.error('Typesetting problem',e.message)}
   if(x.dataset.tag){
      const id=selectedDoc+'-eq-'+x.dataset.tag;
      x.id=id;
      const n=x.querySelector('.tag');if(n){
        const target=document.createElement('a');target.className='eq-link';target.href='#'+id;
        target.title='Link to equation '+x.dataset.tag;target.setAttribute('aria-label',target.title);
        while(n.firstChild)target.append(n.firstChild);n.append(target)
      }
   }
 }
 for(let a of all('a[href^="#A"]',element))if(/^\d{3}(?:,|$)/.test(a.textContent))a.textContent='['+a.textContent+']';
 for(let a of all('[data-local]',element)){a.href=root+a.dataset.local;a.target='_blank';a.rel='noopener'}
 for(let h of all('h2[id],h3[id]',element)){
    const a=document.createElement('a');a.href='#'+h.id;a.className='anchor';a.textContent='§';a.setAttribute('aria-label','Link to section '+h.textContent);h.append(a);
 }
}
function fit(){
 const el=$('.prose');if(!el)return;
 const w=el.clientWidth;
 const displays=all('.tex.display',el);
 for(let e of displays){e.classList.remove('stacked','scroll-equation');e.querySelector('.overflow-label')?.remove()}
 const sizes=displays.map(e=>[e,e.scrollWidth>e.clientWidth+1]);
 for(let [e,need] of sizes){
   if(!need)continue;
   if(e.dataset.tag){
     e.classList.add('stacked');
     const box=document.createElement('span');box.className='overflow-label';
     box.innerHTML=link('#'+e.id,'('+e.dataset.tag+')','math-tag');
     e.append(box);
   }
 }
 const wide=displays.filter(e=>e.scrollWidth>e.clientWidth+1);
 for(let e of wide)e.classList.add('scroll-equation');
 for(let e of displays.filter(e=>e.querySelector('.overflow-label')&&!e.classList.contains('scroll-equation'))){
   const label=e.querySelector('.overflow-label');label.classList.add('fits');
 }
 const inlines=all('.tex.inline .katex-html>.base',el);
 for(let n of inlines){
    if(n.getBoundingClientRect().width>w-12)n.closest('.tex').classList.add('wide-inline')
 }
 for(let e of all('.tex.display,.table,.tex.inline.wide-inline',el)){
   if(e.scrollWidth>e.clientWidth+2){e.setAttribute('tabindex','0');e.title='Scroll horizontally to read the full expression.'}else{e.removeAttribute('tabindex');e.removeAttribute('title')}
 }
}
function rowRef(k,cls=''){
 const d=by.get(k);return '<li><a class="'+cls+'" href="#'+k+'"><span class="source-code">'+k+'</span><span>'+esc(d.title)+'</span></a></li>'
}
function refs(title,ids){
 ids=uniq(ids).filter(x=>x!==selectedDoc&&by.has(x));
 if(!ids.length)return '';
 const label=ids.length>1?'<small> · '+ids.length+'</small>':'';
 const show=8;
 return '<section class="ref-section"><h2>'+esc(title)+label+'</h2><ul class="refs">'+ids.slice(0,show).map(k=>rowRef(k)).join('')+'</ul>'+(ids.length>show?'<details class="longer"><summary>Show '+(ids.length-show)+' more</summary><ul class="refs">'+ids.slice(show).map(k=>rowRef(k)).join('')+'</ul></details>':'')+'</section>';
}
const details=(title,html,open)=>'<details'+(open&&!mobile()?' open':'')+'><summary>'+esc(title)+'</summary>'+html+'</details>';
function leftNav(d){
 let html='';
 if(d.headings.length)html+=details(d.series==='G'?'In this section':'In this proof','<ol class="spine-list">'+d.headings.map(h=>'<li class="'+(h.level===3?'sub':'')+'">'+link(here(d,'-'+h.key),h.title)+'</li>').join('')+'</ol>',true);
 if(d.tags.length)html+=details('Equations · '+d.tags.length,'<div class="links">'+d.tags.map(v=>link(here(d,'-eq-'+v),v,'taglink')).join('')+'</div>',true);
 const group=d.series==='R'?data.blocks[d.block-1]:null;
 const scope=docs.filter(v=>v.series===d.series&&(d.series!=='R'||d.block===v.block)&&(d.series!=='A'||d.group===v.group));
 const caption=group?'R'+pad(group.lo)+'–R'+pad(group.hi):d.series==='A'?d.group:d.series==='G'?'All guide sections':'The four papers';
 const entries=scope.map(v=>'<li class="'+(v.code===d.code?'here':'')+'"><a href="#'+v.code+'"'+(v.code===d.code?' aria-current="page"':'')+'><span class="key">'+v.code+'</span><span>'+esc(v.title)+'</span></a></li>').join('');
 html+=details(caption,'<ol class="spine-list">'+entries+'</ol>',!group||!d.headings.length);
 if(group)html+=details('Related reading',shortLinks(group.links),true);
 return '<aside class="spine" aria-label="Reading navigation">'+html+'</aside>'
}
function outline(d){
 const book=d.series==='A', entries=[];
 for(let i=1;i<=d.pages;i++){
   const names=uniq(d.outline.filter(o=>o[1]===i).map(o=>o[0]));
   entries.push('<li id="'+d.code+'-p'+i+'" class="outline-item"><a target="_blank" rel="noopener" href="'+url(pp(d.pdf,i))+'"><span class="pno">p. '+i+'</span><span>'+esc(names.join(' · ')||'Page '+i)+'</span></a></li>')
 }
 let quick='';
 if(d.focus)quick='<p>For the main estimates, start with these four pages.</p><div class="actions">'+d.focus.map(p=>ext(pp(d.pdf,p),'Page '+p,'textlink')).join('')+'</div>';
 if(book)quick='<div class="links">'+ext(pp(old+'bidisk-corona-collected-notes.pdf',d.collected_start),'Collected pp. '+d.collected_start+'–'+d.collected_end)+(d.selected_start?ext(pp(old+'endpoint-and-theorem-d.pdf',d.selected_start),'Selected pp. '+d.selected_start+'–'+d.selected_end):'')+ext(old+'index.html#n'+d.code.slice(1),'Earlier index')+'</div>';
 return quick+'<section class="bookmark-list"><h2>Pages and proofs</h2><ol class="outline">'+entries.join('')+'</ol></section>';
}
function pageActions(d){
 let out='';
 if(d.pdf)out+=ext(pp(d.pdf,d.page||1),d.page?'Guide '+(d.pdf===data.guide+'.pdf'?'III':d.pdf===data.secondGuide+'.pdf'?'II':'I')+' · p. '+d.page:'Open PDF · '+d.pages+' pages','first');
 if(d.series==='R')out+=ext(pp(d.book,d.book_start),(d.book===data.book+'.pdf'?'Proofs III · ':d.book===data.secondBook+'.pdf'?'Proofs II · ':'Proofs I · ')+(d.book_start===d.book_end?'p. '+d.book_start:'pp. '+d.book_start+'–'+d.book_end),'first')+ext(d.source,'Original Markdown');
 if(d.series==='G')out+=ext(d.tex,'Guide TeX')+ext(d.source,'Guide Markdown');
 if(d.pages)out+=ext(d.source,'TeX source');
 if(d.bundle)out+=ext(d.bundle,'Source package','',true);
 return '<div class="page-links">'+out+'<button type="button" id="read-source">View source here</button>'+(d.body?'<button type="button" id="print-page">Print</button>':'')+'</div>';
}
function paperInfo(d){
 const type=d.series;
 const sourceLabel=type==='G'?'Section source · Markdown':type==='R'?'Original text · Markdown':'Full source · TeX';
 const source='<details class="source" id="source"><summary>'+sourceLabel+'</summary><pre tabindex="0" aria-label="'+sourceLabel+'"></pre></details>';
 const caveat=d.caution?'<aside class="consequence"><strong>Editorial note</strong>'+esc(d.caution)+shortLinks(d.related)+'</aside>':'';
 const body=d.body?'<div class="prose">'+d.body+'</div>':outline(d);
 const description='<p class="dek">'+esc(d.summary)+'</p>';
 let more=d.related.filter(k=>!d.refs.includes(k));
 let incoming=d.backlinks, guideLinks=incoming.filter(k=>k[0]==='G'), other=incoming.filter(k=>k[0]!=='G');
 const foot=type==='R'?'The text above is a working proof. Numbered references in square brackets refer to the earlier collection. The explanatory note, if present, is editorial.':type==='G'?'This section summarizes the argument. Check its assumptions and constants in the linked papers and drafts.':'The PDF and the source preserve the earlier paper. The page links use its own pagination.';
 const meta=type==='G'?d.subject:type==='R'?'Working proof · '+d.group:type==='P'?'Supplement · '+d.kind:d.group+' · '+d.kind;
 const block=type==='R'?data.blocks[d.block-1]:null;
 const context=block?block.links.filter(k=>!d.refs.includes(k)&&!guideLinks.includes(k)&&!more.includes(k)):[];
 const ord=docs.filter(t=>t.series===type),pos=ord.findIndex(t=>t.code===d.code);
 const adjacent=(v,dir)=>v?'<a class="'+dir+'" href="#'+v.code+'"><span>'+(dir==='prev'?'← '+v.code:v.code+' →')+'</span><b>'+esc(v.title)+'</b></a>':'';
 const pager='<nav class="pager" aria-label="Previous and next in this series">'+adjacent(ord[pos-1],'prev')+adjacent(ord[pos+1],'next')+'</nav>';
 return '<article class="reading" data-code="'+d.code+'"><div class="label-line"><span class="source-code">'+d.code+'</span><span class="eyebrow">'+esc(meta)+'</span></div><h1>'+esc(d.title)+'</h1>'+description+pageActions(d)+caveat+body+'<div class="proof-note">'+foot+'</div>'+source+
 refs(type==='G'?'Proofs and referenced sections':'Links in the proof',d.refs)+refs('Related reading',more)+refs('In the guide',guideLinks)+refs('Context for this group',context)+refs('Other drafts linking here',other)+pager+'</article>'
}
function targetDoc(k,suffix,token){
 if(token!==changeToken||selectedDoc!==k)return;
 const elem=suffix?document.getElementById(k+suffix):null;
 for(const x of all('.chosen',view))x.classList.remove('chosen');
 if(elem){elem.classList.add('chosen');elem.scrollIntoView({block:'start'})}
 else goTop();
}
function showDoc(d,suffix,token){
 setHeading(d.code+' · '+d.title,d.series);
 if(selectedDoc===d.code&&$('.reading')){targetDoc(d.code,suffix,token);return}
 selectedDoc=d.code;
 let crumbs=tree(d.series,d.code);
 if(lastCatalog&&(lastCatalog.includes('?')||lastCatalog==='#search'))crumbs=crumbs.replace('</nav>','<span>·</span>'+link(lastCatalog,'Back to results')+'</nav>');
 view.innerHTML=crumbs+'<div class="read-layout">'+leftNav(d)+paperInfo(d)+'</div>';
 if(d.body)math($('.prose'));
 const src=$('#source'), inject=()=>{if(!src.querySelector('pre').textContent)src.querySelector('pre').textContent=d.raw};
 src.addEventListener('toggle',()=>{if(src.open)inject()});
 $('#read-source').onclick=()=>{inject();src.open=true;src.scrollIntoView({block:'start'});src.querySelector('summary').focus({preventScroll:true})};
 if($('#print-page'))$('#print-page').onclick=()=>window.print();
 const nav=$('.spine .here'),spine=$('.spine');
 if(nav&&!mobile()&&nav.offsetHeight&&nav.offsetTop>spine.clientHeight-50)spine.scrollTop=nav.offsetTop-spine.clientHeight*.42;
 for(const sample of all('.prose pre',view)){sample.tabIndex=0;sample.setAttribute('role','region');sample.setAttribute('aria-label','Code example')}
 fit();targetDoc(d.code,suffix,token);
 document.fonts.ready.then(()=>{if(token!==changeToken)return;fit();if(suffix)targetDoc(d.code,suffix,token)});
}

function files(){
 setHeading('Files and provenance','files');
 const block=(title,description,items)=>'<section class="filegroup"><h2>'+title+'</h2><p>'+description+'</p><ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul></section>';
 const overview=[link('#G53','What changed after R433'),link('#G83','Open estimates'),ext(data.guide+'.pdf','Guide III · G53–G83 · 63 pages'),ext(data.guide+'.tex','Guide III TeX'),ext('developments.md','Guide III Markdown'),ext(data.book+'.pdf','Proofs III · R434–R609 · 559 pages'),ext(data.book+'.tex','Proofs III TeX'),ext('proof-map.md','Unified proof map'),ext('README.md','Release notes'),'<a href="https://github.com/chen-zhijian/bidisk-corona" target="_blank" rel="noopener">GitHub repository ↗</a>'];
 const second=[link('#G31','What changed after R259'),ext(data.secondGuide+'.pdf','Guide II · G31–G52 · 44 pages'),ext(data.secondGuide+'.tex','Guide II TeX'),ext('continuation.md','Guide II Markdown'),ext(data.secondBook+'.pdf','Proofs II · R260–R433 · 1,043 pages'),ext(data.secondBook+'.tex','Proofs II TeX')];
 const first=[ext(data.firstGuide+'.pdf','Guide I · G01–G30 · 30 pages'),ext(data.firstGuide+'.tex','Guide I TeX'),ext('guide.md','Guide I Markdown'),ext(data.firstBook+'.pdf','Proofs I · R001–R259 · 818 pages'),ext(data.firstBook+'.tex','Proofs I TeX')];
 if(root)second.push('<a href="2026-12-27/index.html">December 27 reader</a>');
 if(root)first.push('<a href="2026-12-26/index.html">December 26 reader</a>');
 if(root)overview.unshift('<a href="bidisk-corona-research-2026-12-28.zip" download>Complete offline collection · ZIP</a>');
 const older=[ext(old+'index.html','December 24 index'),ext(old+'bidisk-corona-research-guide.pdf','Earlier guide · 24 pages'),ext(old+'endpoint-and-theorem-d.pdf','Endpoint and Theorem D · 168 pages'),ext(old+'bidisk-corona-collected-notes.pdf','Collected papers with their guide · 1,804 pages'),ext(old+'proof-map.md','Earlier proof map'),ext(old+'SHA256SUMS.txt','December 24 checksums')];
 if(root)older.push('<a href="index-2026-12-20.html" target="_blank" rel="noopener">Preserved December 20 index</a>','<a href="bidisk-corona-research-2026-12-20.zip" download>Original December 20 collection · ZIP</a>');
 const paperlist=docs.filter(d=>d.series==='P').map(d=>link(here(d),d.code+' · '+d.title)+' &nbsp; '+ext(d.pdf,'PDF')+' · '+ext(d.source,'TeX')+(d.bundle?' · '+ext(d.bundle,'ZIP','',true):''));
 const md='proofs/notes/';
 view.innerHTML=tree('Files')+'<h1>Files and provenance</h1><p class="file-intro">All texts, equations and PDF links work offline when the release folder stays together. The source documents preserve the original arguments. The guide, links and editorial notes describe their scope. The checksums establish file identity only.</p><div class="files">'+
 block('December 28 record','Research paused after R609. These AI-assisted drafts await review. The full problem remains open here.',overview)+block('December 27 record','The second guide and proof volume cover the investigations after R259 through R433.',second)+block('December 26 record','The first guide and proof volume retain their original page numbering.',first)+
 block('Papers and sources','Each paper has its own equation numbers. The ZIP files include companion material.',paperlist)+
 block('Proof drafts and earlier notes','Open any draft to read the typeset argument and compare it with its Markdown source.',[link('#drafts','All 609 drafts by investigation'),ext(md+'2026-12-28-research-index.md','R434–R609 with page ranges'),ext(md+'2026-12-27-research-index.md','R260–R433 with page ranges'),ext(md+'2026-12-26-research-index.md','R001–R259'),ext(md+'2026-12-24-moving-fibers.md','Moving finite fibers'),ext(md+'2026-12-24-power-transfer.md','Power transfer and uniform approximation')])+
 block('Previous collections','The December 24 release includes the 98 earlier papers and their editable sources.',older)+
 block('Catalog and verification','The unified catalog has 794 entries. Each item points back to the local reader and the source files.',[ext('catalog.csv','Catalog spreadsheet · CSV','',true),ext('catalog.json','Structured catalog · JSON'),ext('SHA256SUMS.txt','SHA-256 checksums'),ext('assets/katex/LICENSE','KaTeX 0.16.22 license')])+
 block('Finite checks','These ten calculation scripts reproduce finite tests only. Check their hypotheses in the associated drafts.',data.checks.map(p=>ext(p,p.split('/').pop())))+'</div>';
 goTop()
}
function router(){
 clearTimeout(timer);const token=++changeToken;
 const [route,query='']=location.hash.slice(1).split(/\?(.*)/);
 if(route==='main'){document.getElementById('main').focus();return}
 const params=new URLSearchParams(query);
 const previous=selectedDoc;currentFilters=null;
 let key=route, suffix='';
 const legacy=/^p(\d{3})-(\d+)$/i.exec(key);
 if(legacy){key='A'+legacy[1];suffix='-p'+legacy[2]}
 else if(/^n\d+$/i.test(key))key='A'+key.slice(1);
 else{const m=/^([gpar]?\d{1,3})(-(?:s\d+|eq-[\w.-]+|p\d+))?$/i.exec(key);if(m){key=m[1];suffix=m[2]||''}}
 const doc=by.get(codeInput(key));
 const isHome=!route||route==='home'||route==='top';
 home.hidden=!isHome;view.hidden=isHome;
 if(doc){openEntry(doc,suffix,token);return}
 selectedDoc='';
 if(isHome){view.innerHTML='';lastCatalog='';returnPoint='';setHeading('',null);goTop();return}
 if(route==='files'){files();return}
 const s=Object.keys(roots).find(k=>roots[k]===route);
 if(s!==undefined||['browse','library','notes','records','finder','query','q','results','search'].includes(route)){
   returnPoint=previous&&location.hash===lastCatalog?previous:'';
   catalog(s??(route==='library'?'A':''),params);return
 }
 setHeading('Unknown entry',null);view.innerHTML=tree('Entry')+'<h1>Entry unavailable</h1><p class="file-intro">This location is outside the catalog. Use an identifier such as R259, P01 or A098.</p>'+link('#search','Search the record','strong');goTop();
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',router);
let lastSize;
window.addEventListener('resize',()=>{clearTimeout(lastSize);lastSize=setTimeout(fit,100)});
window.addEventListener('keydown',e=>{
 if((e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(?:INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
   e.preventDefault();if($('#q')){$('#q').focus();$('#q').select()}else location.hash='search'
 }
 if(e.key==='Escape'&&e.target.id==='q'){$('#q').value='';changeResults()}
});
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 const href=a.getAttribute('href')||'';
 if(href==='#main'){e.preventDefault();$('#main').focus({preventScroll:true});return}
 if(href.startsWith('#')&&href===location.hash){
   e.preventDefault();if(href==='#search'&&$('#q'))$('#q').focus();else router()
 }
});
window.addEventListener('beforeprint',()=>{
 for(const expr of all('.tex.display .katex-display'))if(expr.scrollWidth>expr.parentElement.clientWidth)expr.style.zoom=Math.min(1,(expr.parentElement.clientWidth-12)/expr.scrollWidth)
});
window.addEventListener('afterprint',()=>{for(const expr of all('.tex.display .katex-display'))expr.style.zoom=''});
router();
})();
