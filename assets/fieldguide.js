(()=>{const sw=document.querySelector('#switch'),url=sw.getAttribute('href');function jump(){sw.setAttribute('href',url+location.hash)}jump();window.addEventListener('hashchange',jump);
const bar=document.querySelector('#filter');if(!bar)return;
bar.hidden=false;const items=[...document.querySelectorAll('[data-group]')],tabs=[...bar.querySelectorAll('button')],ar=document.documentElement.lang==='ar',box=bar.querySelector('input'),out=bar.querySelector('output');
const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u064b-\u065f\u0670]/g,'').replace(/ى/g,'ي').trim();let group='0';
function show(){let count=0;for(const card of items){card.hidden=!(group==='0'||card.dataset.group===group)||!norm(box.value).split(/\s+/).every(word=>norm(card.textContent).includes(word));if(!card.hidden)count++}tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===group)));out.textContent=count?(ar?count+' من '+items.length:count+' of '+items.length):(ar?'لا توجد نتائج. غيّر البحث أو اختر كل الموضوعات.':'No matches. Try another term or select all topics.')}
tabs.forEach(b=>b.onclick=()=>{group=b.dataset.cat;show()});box.addEventListener('input',show);show()})();
