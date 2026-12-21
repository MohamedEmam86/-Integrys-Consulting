'use strict';
const $=id=>document.getElementById(id);
const glyphs={
 arrow:'M5 12h14m-6-6 6 6-6 6',open:'M5 19 19 5M6 5h13v13',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',exit:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
 play:'M7 4 20 12 7 20Z',pause:'M6 5h3v14H6zm9 0h3v14h-3z',
 mute:'M11 4 5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6',sound:'M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8m3-11q7 7 0 14',
 close:'M6 6l12 12M18 6 6 18',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 replay:'M3 3v6h6M3 9a9 9 0 1 1 1 8',sliders:'M3 7h5m4 0h9M3 17h10m4 0h4M8 4h4v6H8zm5 10h4v6h-4z'};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path '+(['play','pause'].includes(k)?'fill="currentColor" ':'')+'d="'+glyphs[k]+'"/></svg>';
let en=new URLSearchParams(location.search).get('lang')==='en';
const t=(a,b)=>en?b:a,L=pair=>pair[+en],n=num=>num.toLocaleString(en?'en-US':'ar-EG'),pad=v=>String(v).padStart(2,'0');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const marks=[0,4,13,24,35,44,53,62,71,79,88,96,100],END=11;
let at=0,idx=0,started=false,playing=false,last=0,muted=true,buttons=[],returnToPlay=false,speed=1;
const bg=[$('back').firstElementChild],dialog=$('panel'),track=$('score');
const qs=new URLSearchParams(location.search);
const embedded=parent!==window&&qs.get('popup')==='1';
document.documentElement.classList.toggle('inPopup',embedded);
const notifyHost=message=>{if(embedded)parent.postMessage(message,location.origin)};
muted=false;
const dest='https://integrysconsult.com/#contact';
for(let i=1;i<=10;i++){const img=new Image();img.alt='';img.decoding='async';img.src='media/'+i+'.webp';bg.push(img);$('back').append(img)}
function btn(id,k,label){const b=$(id);b.innerHTML=icon(k);b.title=label;b.setAttribute('aria-label',label)}
function arrows(){return icon(t('prev','next'))}
function tiles(){return cases.map((s,i)=>'<button class="tile" data-scene="'+(i+1)+'"><img src="media/'+s.img+'.webp" alt=""><span class="num">'+pad(i+1)+'</span><b>'+L(s.name)+'</b></button>').join('')}
function controls(){
 btn('play',playing?'pause':at>=100?'replay':'play',playing?t('إيقاف مؤقت','Pause'):at>=100?t('إعادة المشاهدة','Replay'):t('تشغيل','Play'));
 btn('sound',muted?'mute':'sound',muted?t('تشغيل الموسيقى','Enable music'):t('كتم الموسيقى','Mute music'));
 $('sound').setAttribute('aria-pressed',String(!muted));
 btn('full',document.fullscreenElement?'exit':'full',document.fullscreenElement?t('الخروج من ملء الشاشة','Exit fullscreen'):t('ملء الشاشة','Fullscreen'));
 $('full').hidden=!document.fullscreenEnabled;
 $('player').hidden=!started;$('speed').hidden=!started;
 $('stage').classList.toggle('playmode',started);
 $('prev').disabled=at===0;$('next').disabled=idx===END;
 $('speed').title=t('سرعة العرض','Playback speed');$('speed').textContent=speed+'×';
 notifyHost('integrys-update');
 const action=playing?icon('pause')+t('إيقاف مؤقت','Pause film'):icon('play')+t('استكمل العرض','Resume film');
 $('primary').innerHTML=idx===END?t('ابدأ التقييم','Find my pilot')+arrows():started?action:icon('play')+t('شاهد وجرّب','Play & explore')+'<small dir="ltr">01:40</small>';
}
function translate(){
 document.querySelectorAll('#applications [data-ar]').forEach(el=>{el.textContent=el.dataset[en?'en':'ar'];if(el.dataset.try)el.href='?scene='+el.dataset.try+(en?'&lang=en':'')});
 document.documentElement.lang=t('ar','en');document.documentElement.dir=t('rtl','ltr');
 document.title=t('إنتيجريس | حلول الذكاء الاصطناعي للأعمال','Integrys | AI for Business');
 $('lang').innerHTML=icon('globe')+t('EN','العربية');
 $('lang').setAttribute('aria-label',t('English','العربية'));
 $('brand').title=t('بداية العرض','Return to intro');
 $('contact').innerHTML=t('تواصل معنا','Contact us')+icon('open');
 $('rail').setAttribute('aria-label',t('حلول الذكاء الاصطناعي','AI solutions'));
 $('rail').innerHTML=tiles();buttons=[...$('rail').children];
 btn('prev','prev',t('المشهد السابق','Previous scene'));btn('next','next',t('المشهد التالي','Next scene'));
 btn('close','close',t('إغلاق','Close'));
 $('seek').setAttribute('aria-label',t('توقيت العرض','Film position'));
 paint();
}
function paint(){
 let s=cases[idx-1],end=idx===END;
 $('stage').classList.toggle('story',!!s);$('heart').hidden=!!s;
 bg.forEach((im,i)=>im.classList.toggle('shown',i===(s?s.img:0)));
 let title=s?L(s.title):end?t('ما أول قرار|ستجرّبه؟','What will you|try first?'):t('من قلب القاهرة|جرّب بكرة.','From Cairo,|test your next move.');
 $('title').innerHTML=title.replace('|','<br><em>')+'</em>';
 $('kicker').textContent=s?pad(idx)+'  /  '+L(s.name):end?t('فحص إنتيجريس للأعمال','Integrys Business MRI'):t('إنتيجريس  /  حلول الذكاء الاصطناعي','Integrys  /  AI for business');
 $('desc').textContent=s?L(s.desc):end?t('اختر تحدّيًا والبيانات المتاحة لديك لنقترح تجربة أولى ومقياسًا لنجاحها.','Choose a challenge and your available data. Get a pilot idea and a measure of success.'):t('عشرة قرارات من واقع الشركات المصرية. غيّر الأرقام داخل المشهد وشاهد أثرها فورًا.','Ten decisions facing Egyptian businesses. Change the inputs on screen and see the impact.');
 $('chapter').innerHTML=started?'<small>'+pad(idx+1)+' / 12</small>'+(s?L(s.name):end?t('الخطوة التالية','Next step'):t('البداية','Introduction')):icon('grid')+t('اختر تجربة','Choose a scenario');
 $('secondary').innerHTML=s?t('كيف نحسبها؟','How it works')+arrows():end?icon('replay')+t('شاهد مجددًا','Replay'):t('من أين أبدأ؟','Where do I start?')+arrows();
 $('illustration').replaceChildren();if(s){if(!edited.has(idx))values[idx-1]=defaults[idx-1].slice();buildLab(s);autodemo()}
 buttons.forEach((b,i)=>{b.classList.toggle('active',idx===i+1);if(idx===i+1)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 const r=$('rail');
 if(s){const b=buttons[idx-1];r.scrollLeft+=b.getBoundingClientRect().left-r.getBoundingClientRect().left-r.clientWidth/2+b.offsetWidth/2}else r.scrollLeft=0;
 for(const el of [$('copy'),$('illustration')]){el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter')}
 controls();sync();resize()
}
function sync(){
 $('seek').value=at;$('seek').style.setProperty('--pct',at+'%');
 const label=pad(Math.floor(at/60))+':'+pad(Math.floor(at%60));
 if($('elapsed').textContent!==label){$('elapsed').textContent=label;$('seek').setAttribute('aria-valuetext',label+' / 01:40')}
 $('prev').disabled=at===0
}
function audioSync(){
 if(muted||!playing||document.hidden){track.pause();return}
 if(!track.hasAttribute('src'))track.src='media/pulse.mp3';
 track.playbackRate=speed;track.currentTime=at;
 track.play().catch(e=>{if(e.name!=='AbortError'){muted=true;controls();$('sound').title=t('تعذّر تشغيل الموسيقى','Audio unavailable')}})
}
track.addEventListener('playing',()=>{if(Math.abs(track.currentTime-at)>.25)track.currentTime=at});
function run(on){
 playing=on;last=performance.now();controls();audioSync()
}
function jump(sec,on=playing){
 at=Math.max(0,Math.min(sec,100));idx=marks.slice(0,-1).filter(m=>m<=at).length-1;
 started=true;run(on&&at<100);paint();
}
function toggle(){if(!started||at>=100)jump(0,true);else run(!playing)}
function pick(i){jump(marks[i],false)}
$('brand').onclick=()=>{started=false;idx=at=0;run(false);paint()};
$('lang').onclick=()=>{en=!en;translate()};
$('rail').onclick=e=>{const tile=e.target.closest('[data-scene]');if(tile)pick(+tile.dataset.scene)};
$('primary').onclick=()=>idx===END?quiz():toggle();
$('secondary').onclick=()=>!idx?quiz():idx===END?jump(0,true):detail(idx);
$('prev').onclick=()=>jump(marks[Math.max(0,idx-1)]);
$('next').onclick=()=>jump(marks[Math.min(END,idx+1)]);
$('play').onclick=toggle;
$('speed').onclick=()=>{speed=speed===1?1.25:speed===1.25?1.5:1;controls();track.playbackRate=speed};
$('sound').onclick=()=>{muted=!muted;if(!muted&&!started)toggle();else{controls();audioSync()}};
$('seek').oninput=e=>jump(Number(e.target.value));
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}};
document.addEventListener('fullscreenchange',controls);
document.addEventListener('visibilitychange',()=>{last=performance.now();audioSync()});
document.addEventListener('keydown',e=>{
 if(window.scrollY>=innerHeight*.75||dialog.open||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input')||!started)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(at+(e.key==='ArrowRight'?5:-5))}
 if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();toggle()}
});
function detail(i){
 const s=cases[i-1];
 let note=s.key==='carbon'?'<a class="fine" style="text-decoration:underline" target="_blank" rel="noopener" href="https://www.eg.kfh.com/wp-content/uploads/2025/09/KFH-Egypt-2024-Sustainability-Report.pdf#page=68">'+t('مصدر المعامل التاريخي · تقرير ٢٠٢٤','Historical factor · 2024 report')+icon('open')+'</a>':'';
 show(t('تفاصيل المثال','Behind this example'),'<h2 id="heading">'+L(s.name)+'</h2><p>'+L(s.offer)+'</p>'+note+'<p class="fine">'+t('جميع بيانات التشغيل افتراضية. تبقى اختياراتك داخل الصفحة.','Operating data are fictional. Choices stay on this page.')+'</p>'+cta(i))
}
function demo(i){returnToPlay=false;dialog.close();pick(i)}

// Two small models fitted locally. All inputs below are synthetic.
function fit(rows){
 const avg=k=>rows.reduce((v,r)=>v+r[k],0)/rows.length,x=avg(0),y=avg(1);
 const m=rows.reduce((a,[u,v])=>a+(u-x)*(v-y),0)/rows.reduce((a,[u])=>a+(u-x)**2,0);
 return u=>Math.round(y+m*(u-x))
}
const kwhModel=fit([[180,5240],[200,5560],[220,6060],[240,6250],[260,6760],[280,7160],[300,7640],[320,7900]]);
const paperModel=fit([[3400,1650],[4000,2090],[4800,2340],[5400,2690],[6000,2990],[7200,3670],[8000,3870],[9600,4880]]);
const branches=[[260,8610,18],[220,6220,12],[285,7510,16]];
const depots=[[6000,3200,2400],[4800,2300,2500],[8000,4600,3400]];
const samples=[[[12,87,42,75,94,81,32,65],[0,1,0,1,1,0,0,0]],[[61,73,51,40,48,95,68,19],[1,1,0,0,0,1,1,0]]];
function inspect(b,x){
 let flagged=0,miss=0,extra=0;
 const dots=samples[b][0].map((v,i)=>{
 let f=v>=x,y=samples[b][1][i];if(f)flagged++;if(f&&!y)extra++;if(!f&&y)miss++;
 return f?(y?'good':'over'):y?'miss':'ok'
 });return {flagged,miss,extra,dots}
}
const defaults=cases.map(s=>s.controls.map(c=>Array.isArray(c[2])?c[3]:c[5]));
const values=defaults.map(v=>v.slice()),edited=new Set();
function preset(i,a,b){
 let s=cases[i-1],k=s.key;
 if(k==='expansion')return [Math.floor(7000/b),b];
 if(k==='sustainability')return [a,depots[a][1]];
 if(k==='vision'){
 let score=x=>{let r=inspect(b,x);return (r.miss+r.extra)*10+r.miss};
 return [Array.from({length:21},(_,i)=>i*5).sort((x,y)=>score(x)-score(y))[0],b]
 }
 return [s.preset[2]??a,s.preset[3]??b]
}
const money=x=>n(Math.abs(x))+t(' ج.م',' EGP');
function outcome(s,a,b){
 const out=(headline,note,fraction,flag=false)=>({headline,note,fraction:Math.max(0,Math.min(1,fraction)),flag});
 if(s.key==='carbon'){
 const [h,k,l]=branches[a],estimate=kwhModel(h),cut=b*l*26,after=k-cut,ef=0.0003767;
 return out(n(+(after*ef).toFixed(2))+' tCO₂e',t('الفاتورة ','Bill ')+n(k)+t(' · توقّع النموذج ',' · Model ')+n(estimate)+t(' ك.و.س',' kWh')+'<br>'+t('خفض محتمل ','Potential cut ')+n(cut)+t(' ك.و.س',' kWh')+' · '+n(+(cut*ef).toFixed(2))+' tCO₂e',after/k,after>estimate*1.1)
 }
 if(s.key==='sustainability'){
 const [ret,w]=depots[a],gap=w-b;
 return out(gap<0?t('راجع التكرار','Check duplicates'):n(+(100*b/w).toFixed(1))+'% '+t('موثّق','matched'),
 t('وزن الخروج ','Outbound ')+n(w)+t(' · توقّع النموذج ',' · Model ')+n(paperModel(ret))+t(' كجم',' kg')+'<br>'+(gap===0?t('الإيصالات مكتملة. اطلب شهادة المعالجة.','Matched. Verify processing.'):n(Math.abs(gap))+t(gap<0?' كجم زيادة في الإيصالات':' كجم دون إيصال',gap<0?' kg excess receipts':' kg without receipts')),b/w,gap!==0)
 }
 if(s.key==='invoices'){
 const qty=[1000,2500,1800][a],diff=([48,52,55][a]-48-b)*qty;
 return out(diff===0?t('السعر مطابق','Price matched'):money(diff),n(qty)+t(' توصيلة · ',' deliveries · ')+(diff>0?t('زيادة تحتاج مراجعة','Overcharge to verify'):diff<0?t('أقل من العقد','Below contract'):t('لا يوجد فرق','No variance')),Math.abs(diff)/14400,diff>0)
 }
 if(s.key==='expansion'){
 const cash=(7000-a*b)*1000,limit=Math.floor(7000/b);
 return out(money(cash),t(cash<0?'عجز في الميزانية':'رصيد متبقٍ',cash<0?'Funding gap':'Budget left')+' · '+t('الحد الأقصى ','Maximum ')+n(limit)+t(' فروع',' branches'),a*b/7000,cash<0)
 }
 if(s.key==='memory'){
 const deny=a===1&&!b;
 return out(a===2?t('لا يوجد دليل','No source'):deny?t('وصول مقيّد','Restricted'):'SOP '+(a?'08 · §5':'04 · §3'),a===2?t('أحِل السؤال للموارد البشرية.','Refer to HR.'):deny?t('اطلب الصلاحية من مدير المراجعة.','Request access from the audit lead.'):a?t('راجِع التسويات قبل اعتماد الإقفال.','Check reconciliations before close.'):t('علّق القيد واطلب نسخة موثّقة.','Hold entry and request evidence.'),a===2?0:deny?.4:1,deny||a===2)
 }
 if(s.key==='venture'){
 const d=(a-3000)*b-120000;
 return out(money(d),t(d<0?'خسارة':'نتيجة تقديرية',d<0?'Loss':'Net contribution')+' · '+(a<=3000?t('لا توجد نقطة تعادل','No break-even'):t('التعادل عند ','Break-even at ')+n(Math.ceil(120000/(a-3000)))+t(' قطعة',' units')),(a-3000)*b/120000,d<0)
 }
 if(s.key==='audit'){
 const same=!a,high=b>50&&a!==2;
 return out(same?t('تعارض صلاحيات','Conflict'):high?t('تصعيد','Escalate'):t('اجتاز الفحص','Checks passed'),high?t('يلزم اعتماد المدير لأن الطلب تجاوز ٥٠ ألفًا.','Above EGP 50k. Director approval required.'):same?t('لا يعتمد أحمد طلبه بنفسه.','Ahmed cannot approve his own order.'):t('المُعتمد مستقل وداخل حد الصلاحية.','Independent approval within limit.'),1-(+same+ +high)/2,same||high)
 }
 if(s.key==='vision'){
 const r=inspect(b,a);return out(n(r.flagged)+' / '+n(8)+t(' للفحص',' flagged'),t('عيوب فائتة ','Missed ')+n(r.miss)+t(' · إنذارات زائدة ',' · False alerts ')+n(r.extra),r.flagged/8,!!r.miss)
 }
 if(s.key==='automation'){
 const h=a*(100-b)/500;
 return out(n(h)+t(' ساعة موفّرة',' hours freed'),n(a*b/100)+t(' طلب يدوي · ',' manual · ')+n(a*.25-h)+t(' ساعة بعد الرقمنة',' hours after automation'),1-b/100)
 }
 const q=Math.min(1200,a)*b;
 return out(n(q)+t(' عبوة',' bottles'),(q<9000?n(9000-q)+t(' عبوة متأخرة',' short'):t('جاهز للشحن','Ready to ship'))+' · '+(a>=1200?t('القيد في التعبئة','Filler at capacity'):t('القيد في التغليف','Packing at capacity')),q/9000,q<9000)
}
function buildLab(s){
 const v=values[idx-1];
 $('illustration').innerHTML='<section class="lab"><div class="labtop"><span>'+t('محاكاة · بيانات افتراضية','Simulation · sample data')+'</span><button id="reset">'+icon('replay')+t('إعادة','Reset')+'</button></div><div id="report" aria-live="polite"><div id="big"></div><div id="insight"></div></div><div class="track"><i id="meter"></i></div>'+s.controls.map((c,j)=>{
 const options=Array.isArray(c[2]);
 return '<div class="field"><div class="between"><label '+(options?'':'for="param'+j+'"')+'>'+t(c[0],c[1])+'</label>'+(options?'':'<b id="read'+j+'"></b>')+'</div>'+(options?'<div class="options" role="group" aria-label="'+t(c[0],c[1])+'">'+c[2].map((p,m)=>'<button data-control="'+j+'" data-val="'+m+'">'+(Array.isArray(p)?L(p):p)+'</button>').join('')+'</div>':'<input type="range" id="param'+j+'" min="'+c[2]+'" max="'+c[3]+'" step="'+c[4]+'" value="'+v[j]+'">')+'</div>'
 }).join('')+'<button id="preset">'+icon('sliders')+t(s.preset[0],s.preset[1])+'</button></section>';
 $('report').insertAdjacentHTML('afterend','<div id="compare"></div>');
 $('illustration').onpointerdown=()=>hold();
 $('illustration').onfocusin=e=>{if(e.target.matches('input,button'))hold()};
 $('illustration').querySelectorAll('[data-control]').forEach(el=>el.onclick=()=>setValue(+el.dataset.control,+el.dataset.val));
 s.controls.forEach((c,j)=>{if(!Array.isArray(c[2]))$('param'+j).oninput=e=>setValue(j,+e.target.value)});
 $('reset').onclick=()=>{hold();values[idx-1]=defaults[idx-1].slice();refresh()};
 $('preset').onclick=()=>{hold();values[idx-1]=preset(idx,...values[idx-1]);refresh()};
 refresh()
}
function setValue(j,x){
 hold();values[idx-1][j]=x;
 if(j===0&&cases[idx-1].key==='sustainability')values[idx-1][1]=depots[x][2];
 refresh()
}
function hold(){edited.add(idx);if(playing)run(false)}
function autodemo(){
 if(!idx||idx===END||edited.has(idx)||reduce.matches||at-marks[idx]<3.25)return;
 const v=defaults[idx-1],next=preset(idx,...v);
 if(values[idx-1].every((x,j)=>x===next[j]))return;
 values[idx-1]=next;refresh();
}
function refresh(){
 const s=cases[idx-1],v=values[idx-1],o=outcome(s,...v);
 $('big').textContent=o.headline;$('insight').innerHTML=o.note;
 $('meter').style.width=o.fraction*100+'%';$('illustration').classList.toggle('warning',o.flag);
 $('illustration').querySelectorAll('[data-control]').forEach(el=>el.setAttribute('aria-pressed',String(v[el.dataset.control]===+el.dataset.val)));
 s.controls.forEach((c,j)=>{const el=$('param'+j);if(el){el.value=v[j];el.style.setProperty('--end',100*(v[j]-c[2])/(c[3]-c[2])+'%');$('read'+j).textContent=n(v[j])+(c[6]||'')}});
 $('preset').disabled=preset(idx,...v).every((x,i)=>x===v[i]);
 const original=defaults[idx-1].slice();
 if(s.key==='carbon'){original[0]=v[0];original[1]=0}
 if(s.key==='sustainability'){original[0]=v[0];original[1]=depots[v[0]][2]}
 const before=outcome(s,...original);
 const change=defaults[idx-1].some((x,i)=>x!==v[i]);
 const alt=s.key==='carbon'?t('بعد ضبط المؤقت','After timer'):s.key==='sustainability'?t('تغطية الإيصالات','Receipt coverage'):t('نتيجة القرار','Decision result');
 $('compare').innerHTML='<span>'+alt+'</span><bdi>'+ (change||s.key==='carbon'?t('قبل التعديل  ','Before  ')+'<bdi>'+before.headline+'</bdi>':t('غيّر المدخلات أدناه','Adjust the inputs'))+'</bdi>';
 $('big').classList.remove('blink');void $('big').offsetWidth;$('big').classList.add('blink');
 if(s.key==='carbon')$('big').setAttribute('dir','ltr');else $('big').removeAttribute('dir');
 draw(performance.now()/1000)
}

function show(label,body){
 if(!dialog.open){returnToPlay=playing;run(false)}
 $('label').textContent=label;$('inner').innerHTML=body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('close').focus({preventScroll:true})
}
$('close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
dialog.onclose=()=>{if(returnToPlay)run(true)};
function cta(i){
 return '<div class="ctas"><a class="fill" href="mailto:info@integrysconsult.com?subject='+encodeURIComponent('Integrys AI | '+L(cases[i-1].name))+'">'+t('راسل إنتيجريس','Email Integrys')+icon('open')+'</a><a href="'+dest+'">'+t('نموذج التواصل','Contact form')+arrows()+'</a></div>'
}
const targets=[
 ['قياس التراكم في محطة واحدة قبل التعديل وبعده.','Compare the backlog at one station before and after a change.'],
 ['قارن عيّنة فواتير بعقودها، واحسب قيمة الفروق التي تأكدت بعد المراجعة.','Match invoices to contracts and total confirmed discrepancies.'],
 ['اختبر نموذج فرع واحد وقارن توقعات التكلفة بما تحقق فعليًا.','Replay one branch opening and compare estimated to actual costs.'],
 ['اختبر عشرة أسئلة متكررة واحسب عدد الإجابات الصحيحة المرتبطة بمصدر.','Test ten frequent questions and count correct, sourced answers.'],
 ['اعرض نموذج المنتج على عملاء محتملين وقِس طلبات التجربة.','Show a prototype to potential buyers and measure trial requests.'],
 ['اختبر فصل الصلاحيات على أوامر شهر واحد وقِس نسبة الاستثناءات المؤكدة.','Check one month of orders and measure the share of confirmed exceptions.'],
 ['قارن نتائج فحص دفعة مصنّفة بقرارات فريق الجودة وقِس الأخطاء.','Compare a labelled batch with inspector decisions and count errors.'],
 ['اختر طلبًا متكررًا وقارن متوسط وقت معالجته قبل الرقمنة وبعدها.','Measure average handling time for one request before and after digitising it.']
];
targets.push(['قارن ثلاثة فروع متقاربة وراجِع قراءات العداد خارج الدوام قبل تجربة المؤقت.','Benchmark three comparable branches and verify after-hours meter readings before a timer pilot.'],['طابق أذون خروج شهر واحد بإيصالات المتعهد وقِس نسبة التغطية الصحيحة.','Match a month of weighbridge tickets to receipts and measure verified coverage.']);
function quiz(step=0,group=0,sel=0){
 const groups=[[[9,10],['خفض الانبعاثات وتوثيق الاستدامة','Cut emissions and substantiate sustainability']],[[1,7],['تحسين الإنتاج والجودة','Improve production and quality']],[[2,6],['تقليل الخسائر ومراجعة المخاطر','Reduce losses and audit risk']],[[3,5],['التوسّع أو إطلاق منتج','Expand or launch a product']],[[4,8],['نقل الخبرة وتبسيط العمل','Share knowledge and simplify work']]];
 const data=[['أزمنة المحطات والكميات','Station times and volumes'],['عقود وفواتير','Contracts and invoices'],['تكاليف وميزانيات الفروع','Branch costs and budgets'],['أدلة العمل أو خبرة الفريق','Manuals or team expertise'],['رسم منتج وتقديرات تكلفة','Product sketch and cost estimates'],['سجلات الصلاحيات والاعتمادات','Access and approval logs'],['صور عينات ونتائج فحص','Sample photos and inspection results'],['نماذج ومسار موافقات','Forms and approval steps'],['فواتير كهرباء الفروع','Branch power bills'],['أذون وزن وإيصالات تدوير','Weighbridge slips and receipts']];
 let label=t('تقييم أولي للأعمال','Business MRI')+'   /   '+(step+1)+' · 3';
 if(step<2){
 const options=step?[...groups[group][0].map(k=>data[k-1]),['لا تتوفر بيانات بعد','No data yet']]:groups.map(g=>g[1]);
 show(label,'<h2 id="heading">'+(step?t('ما المتاح لديك الآن؟','What do you have today?'):t('ما أولويتك الآن؟','What matters most today?'))+'</h2>'+options.map((p,k)=>'<button class="choice" data-q="'+k+'">'+L(p)+arrows()+'</button>').join('')+'<p class="fine">'+t('اختياراتك داخل الصفحة فقط.','Your choices stay on this page.')+'</p>'+(step?'<button id="again">'+t('رجوع','Back')+'</button>':''));
 dialog.querySelectorAll('[data-q]').forEach((b,k)=>b.onclick=()=>step?quiz(2,group,k):quiz(1,k));
 if(step)$('again').onclick=()=>quiz();return
 }
 const id=groups[group][0][sel],i=cases.findIndex(c=>c.img===id)+1,s=cases[i-1];
 show(label,'<h2 id="heading">'+(s?L(s.name):t('ابدأ بتوثيق عيّنة صغيرة','Start with a small sample'))+'</h2><p>'+ (s?L(s.offer):L(groups[group][1]))+'</p><div class="data"><b>'+t('خطوتك الأولى','Your first step')+'</b><p>'+(s?L(targets[id-1]):t('اختر عملية واحدة وسجّل عشر حالات دون بيانات شخصية. حدّد الوقت والتكلفة والأخطاء لتكوين خط أساس.','Log ten examples of one process without personal data. Record time, cost and errors as a baseline.'))+'</p><button id="recommended" class="fill">'+(s?t('جرّب المثال','Try this example'):t('تواصل معنا','Contact us'))+arrows()+'</button></div><button id="again">'+t('إعادة التقييم','Start over')+'</button>');
 $('recommended').onclick=()=>{if(i)demo(i);else if(embedded)notifyHost('integrys-contact');else location.href=dest};$('again').onclick=()=>quiz()
}
// Animated overlays are drawn in object-fit image coordinates.
const canvas=$('fx'),pen=canvas.getContext('2d');
let W,H,rw,rh,ox,oy,scale,frame=0;
function resize(){
 W=canvas.clientWidth;H=canvas.clientHeight;
 const ratio=Math.min(devicePixelRatio,1.5);canvas.width=W*ratio;canvas.height=H*ratio;
 pen.setTransform(ratio,0,0,ratio,0,0);
 scale=Math.max(W/1672,H/941);rw=1672*scale;rh=941*scale;
 const pos=Math.min(.34,Math.max(0,(316*scale-80)/(rw-W||1)));
 const frac=W<rw-1?(idx&&idx!==END?.31:Math.min(pos,innerWidth<=800?.12:.34)):.34;
 $('back').style.setProperty('--pos',frac*100+'%');
 ox=(W-rw)*frac;oy=(H-rh)/2;
 const x=ox+316*scale;
 $('heart').style.left=(en?W-x:x)+'px';$('heart').style.top=(oy+563*scale)+'px';
 $('heart').style.width=Math.max(62,Math.min(136,124*scale))+'px';
 draw(performance.now()/1000)
}
function glow(x,y,r,c='#74ffdf'){
 pen.save();pen.shadowColor=c;pen.shadowBlur=10;pen.fillStyle=c;pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);pen.fill();pen.restore()
}
function line(path,color='#9affeaad',weight=2){
 pen.strokeStyle=color;pen.lineWidth=weight;pen.beginPath();
 path.forEach(([x,y],j)=>j?pen.lineTo(x,y):pen.moveTo(x,y));pen.stroke()
}
function ring(x,y,r,alpha){
 pen.strokeStyle='rgba(105,255,225,'+alpha+')';pen.lineWidth=2;pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);pen.stroke()
}
function draw(clock){
 if(!W)return;
 const p=pen,k=reduce.matches?1:started?at:clock;
 p.clearRect(0,0,W,H);p.save();p.translate(ox,oy);p.scale(scale,scale);
 if(!idx||idx===END){
 const points=[[52,353],[414,276],[754,303],[692,385],[164,376],[488,576],[838,599],[82,713]];
 points.forEach(([x,y],i)=>{
 const mid=(y+563)/2-110-i*7,f=(k*.4+i*.16)%1;
 p.beginPath();p.moveTo(316,563);p.quadraticCurveTo((316+x)/2,mid,x,y);p.strokeStyle='#87ffe56e';p.lineWidth=1.4;p.stroke();
 glow(316+(x-316)*f,(1-f)**2*563+2*(1-f)*f*mid+f*f*y,3.4,'#e3fff8');
 ring(x,y,32*f,1-f);glow(x,y,3.6)
 });
 for(let j=0;j<2;j++){const f=(k*.58+j/2)%1;ring(316,563,55+110*f,.86*(1-f))}
 }else{
 const s=cases[idx-1],v=values[idx-1],r=outcome(s,...v),c=r.flag?'#ffbb72':'#75ffe2';
 const x=Math.max(185,(W*(W<=800?.50:.268)-ox)/scale),y=Math.max(160,((W<=800?105:Math.max(108,H*.155))-oy)/scale);
 const z=.62;
 p.translate(x,y);p.scale(en?-z:z,z);p.translate(-x,-y);
 const j=(Math.sin(k*2.5)+1)/2;
 if(s.key==='vision'){
 const res=inspect(v[1],v[0]);
 res.dots.forEach((q,i)=>{let a=x-130+87*(i%4),b=y-32+78*(i>>2);p.fillStyle='#02111ac2';p.fillRect(a-29,b-26,58,52);p.strokeStyle=['over','miss'].includes(q)?'#ffb96b':q==='good'?'#6ffdd6':'#dfffff83';p.strokeRect(a-29,b-26,58,52);p.fillStyle='white';p.textAlign='center';p.font='bold 25px Arial';p.fillText(samples[v[1]][0][i],a,b+9)});
 line([[x-170,y-64+j*143],[x+170,y-64+j*143]],'#8affd5b0',3)
 }else if(s.key==='expansion'){
 for(let i=0;i<v[0];i++){
 let a=x-184+(i%4)*112+(i%3)*10,b=y-62+(i>>2)*61;
 let color=(i+1)*v[1]>7000?'#ffae65':'#69ffdf';glow(a,b,8,color);ring(a,b,14+j*7,.9)
 }
 }else if(s.key==='carbon'||s.key==='sustainability'){
 let carbon=s.key==='carbon',row=(carbon?branches:depots)[v[0]],points=carbon?[row[1],kwhModel(row[0]),row[1]-26*row[2]*v[1]]:[row[1],paperModel(row[0]),v[1]];
 let mx=Math.max(...points);points.forEach((val,i)=>{
 const a=x+(i-1)*115,ht=180*val/mx,b=y+111;
 p.fillStyle='#00141fab';p.fillRect(a-40,b-190,80,190);p.fillStyle=['#e7f1fa9f','#66d9ffaf',c+'d9'][i];p.fillRect(a-40,b-ht,80,ht);
 p.fillStyle='#fff';p.textAlign='center';p.font='bold 24px Arial';p.shadowBlur=7;p.shadowColor='#02101c';
 p.fillText(val.toLocaleString('en-US'),a,b-ht-12);
 p.font='bold 22px Tajawal, Arial';p.fillText((carbon?t(['الفاتورة','التوقّع','بعد الخفض'],['Bill','Model','After']):t(['الميزان','التوقّع','الإيصالات'],['Scale','Model','Receipts']))[i],a,b+29)
 })
 }else{
 let count=Math.round(r.fraction*14);
 for(let i=0;i<14;i++){let a=x-185+i*28,b=y+Math.sin(i*.46+k)*20;
 line([[a,b+52],[a,b-28-i*4]],i<count?c:'#ccfffc50',12);
 if(i<count)glow(a,b-28-i*4,4,c)}
 }
 }
 p.restore()
}
function tick(ms){
 if(!document.hidden){
 if(playing){
 at=Math.min(100,at+Math.max(0,ms-last)*speed/1000);last=ms;
 if(idx<END&&at>=marks[idx+1]){idx=marks.slice(0,-1).filter(m=>m<=at).length-1;paint()}
 if(at===100)run(false);
 sync();autodemo();
 }
 if(!reduce.matches&&(playing||!started&&!dialog.open)&&ms-frame>=33){draw(ms/1000);frame=ms}
 }
 requestAnimationFrame(tick)
}
new ResizeObserver(resize).observe(canvas);
translate();resize();
if(!embedded){
 const apps=document.getElementById('applications');
 new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&playing&&window.scrollY>innerHeight*.65)run(false)},{rootMargin:'0px 0px -65% 0px'}).observe(apps);
}
const initial=cases.findIndex(s=>s.key===new URLSearchParams(location.search).get('scene'));
if(initial>=0)pick(initial+1);
if(embedded){
 window.integrysPresentation={
   language:()=>en?'en':'ar',
   audible:()=>!muted,
   toggleSound:()=>{muted=!muted;if(!muted&&!playing)toggle();else{controls();audioSync()}},
   stop:()=>{returnToPlay=false;playing=false;track.pause()},
   snapshot:()=>({at,playing,muted,speed,values,edited:[...edited]})
 };
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open&&!document.fullscreenElement){e.preventDefault();notifyHost('integrys-close')}
 });
 document.addEventListener('click',e=>{
  if(e.target.closest('a')?.href===dest){e.preventDefault();notifyHost('integrys-contact')}
 });
 jump(0,true);
}else if(qs.get('continue')==='1'){
 try{
  const saved=JSON.parse(sessionStorage.getItem('integrys.playhead'));
  sessionStorage.removeItem('integrys.playhead');
  if(saved&&Number.isFinite(saved.at)&&Array.isArray(saved.values)){
   speed=[1,1.25,1.5].includes(saved.speed)?saved.speed:1;
   muted=saved.muted===true;
   cases.forEach((s,i)=>{
    const pair=saved.values[i];
    if(!Array.isArray(pair)||pair.length!==2||!pair.every((v,j)=>{
      const c=s.controls[j];
      return Number.isFinite(v)&&(Array.isArray(c[2])?Number.isInteger(v)&&v>=0&&v<c[2].length:v>=c[2]&&v<=c[3])
    }))return;
    values[i]=pair;if(saved.edited?.includes(i+1))edited.add(i+1);
   });
   jump(saved.at, saved.playing===true)
  }
 }catch{}
}
requestAnimationFrame(tick);
