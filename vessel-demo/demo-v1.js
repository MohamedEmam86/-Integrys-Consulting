// Invented vessel identities. No real sanctions lists or identifiers are used.
const ports={};
function port(code,lon,lat,a,e){ports[code]={xy:[lon,lat],a,e,code}}
port('EGALY',29.87,31.17,'الإسكندرية','Alexandria')
port('CYLMS',33.03,34.66,'ليماسول','Limassol')
port('TRMER',34.64,36.79,'مرسين','Mersin')
port('EGPSD',32.31,31.28,'بورسعيد','Port Said')
port('EGSUZ',32.55,29.95,'السويس','Suez')
port('SAJED',39.13,21.46,'جدة','Jeddah')
port('EGSGA',33.94,26.74,'سفاجا','Safaga')
port('SGSIN',103.77,1.24,'سنغافورة','Singapore')
port('MYPKG',101.34,2.99,'بورت كلانغ','Port Klang')
port('NLRTM',4.01,51.96,'روتردام','Rotterdam')
port('GBFXT',1.31,51.95,'فيليكسستو','Felixstowe')
port('BEZEE',3.19,51.36,'زيبروغه','Zeebrugge')
port('FRLEH',0.1,49.48,'لوهافر','Le Havre')
port('GBSOU',-1.4,50.88,'ساوثهامبتون','Southampton')
port('USNYC',-74.04,40.67,'نيويورك','New York')
port('USORF',-76.32,36.94,'نورفولك','Norfolk')
port('USBOS',-71.04,42.35,'بوسطن','Boston')
port('USLAX',-118.26,33.72,'لوس أنجلوس','Los Angeles')
port('USSAN',-117.17,32.71,'سان دييغو','San Diego')
port('JPTYO',139.81,35.61,'طوكيو','Tokyo')
port('JPNGO',136.87,35.05,'ناغويا','Nagoya')
port('AUSYD',151.23,-33.86,'سيدني','Sydney')
port('AUBNE',153.17,-27.38,'بريزبن','Brisbane')
port('ESBCN',2.17,41.34,'برشلونة','Barcelona')
port('FRMRS',5.35,43.32,'مرسيليا','Marseille')
port('ITGOA',8.92,44.4,'جنوة','Genoa')
const lanes=[
 ['EGALY','CYLMS',[[29.77,31.27],[29.78,31.49],[30.02,31.84],[30.38,32.16],[30.82,32.52],[31.35,32.94],[31.81,33.28],[32.19,33.67],[32.59,34.04],[32.9,34.42]],'TRMER',[[33.43,34.57],[34.36,34.73],[34.92,35.29],[34.98,35.79]]],
 ['EGSUZ','SAJED',[[32.56,29.77],[32.71,29.44],[32.98,28.91],[33.4,28.3],[33.8,27.73],[34.05,27.45],[34.63,26.9],[35.12,26.12],[35.94,25.15],[36.55,24.13],[37.42,22.77],[38.28,21.64],[38.92,21.4]]],
 ['NLRTM','GBFXT',[[3.93,51.99],[3.81,52.03],[3.6,52.1],[3.26,52.16],[2.9,52.16],[2.55,52.11],[2.1,51.98],[1.7,51.88],[1.39,51.9]],'BEZEE',[[1.44,51.88],[2.2,51.56],[2.98,51.42]]],
 ['SGSIN','MYPKG',[[103.68,1.17],[103.49,1.25],[103.23,1.29],[102.88,1.52],[102.55,1.65],[102.19,1.83],[101.74,2.12],[101.46,2.33],[101.22,2.62],[101.28,2.74]]],
 ['USNYC','USORF',[[-74.05,40.58],[-73.88,40.47],[-73.72,40.24],[-73.65,39.83],[-73.89,39.35],[-74.27,38.88],[-74.68,38.14],[-75.12,37.52],[-75.72,36.93],[-76.02,37.01],[-76.28,37.01]]],
 ['ESBCN','FRMRS',[[2.24,41.3],[2.43,41.31],[2.68,41.38],[3.11,41.58],[3.39,41.9],[3.68,42.19],[4.09,42.51],[4.61,42.89],[5.08,43.15],[5.25,43.25]],'ITGOA',[[5.24,43.18],[5.58,42.93],[6.78,42.79],[7.69,43.23],[8.59,43.87]]],
 ['USLAX','USSAN',[[-118.22,33.68],[-118.18,33.61],[-118,33.46],[-117.88,33.29],[-117.67,33.06],[-117.55,32.92],[-117.43,32.78],[-117.32,32.63],[-117.22,32.61],[-117.17,32.65]]],
 ['JPTYO','JPNGO',[[139.83,35.46],[139.79,35.28],[139.76,35.11],[139.74,34.86],[139.47,34.61],[139.1,34.42],[138.54,34.3],[137.98,34.29],[137.43,34.39],[137.04,34.52],[136.84,34.62],[136.78,34.86]]],
 ['AUSYD','AUBNE',[[151.27,-33.84],[151.34,-33.82],[151.69,-33.62],[152.45,-32.91],[153.03,-32.05],[153.66,-31.2],[154.03,-30.09],[154.14,-28.62],[154.03,-27.52],[153.69,-26.89],[153.35,-26.77],[153.25,-27.08],[153.25,-27.3]]],
 ['EGPSD','TRMER',[[32.33,31.48],[32.44,31.85],[32.62,32.28],[33.11,32.91],[33.95,33.66],[34.65,34.44],[35.09,35.03],[35.15,35.72],[35.01,36.28]]]
];
const rows=[
 ['NILE ARDENA','EG','cargo',17.4,0,0],['AZURE TILAN','SG','container',18.6,3,null],
 ['SELCORA WAVE','LR','tanker',14.3,1,1],['MERIDIAN ELO','NL','cargo',15.8,2,null],
 ['SABLE ORIN','PA','container',18.3,4,null],['IVORY VALEN','MT','tanker',13.8,5,2],
 ['CORAL TAVIA','JP','container',19.4,7,3],['NORTH NERIS','US','cargo',16.1,6,null],
 ['PELORA SKY','AU','tanker',13.2,8,null],['DELTA RENOA','CY','cargo',14.6,9,4],
 ['NILE VIRENA','MT','container',20.1,0,null],['LUMEN KAVO','SG','tanker',15.3,3,5],
 ['AMBER FENRA','SA','cargo',16.5,1,null],['AZURE DALEN','GB','cargo',13.9,2,6],
 ['TIDAL ORVIA','PA','tanker',12.4,4,7],['VELARA CAPE','FR','container',19.2,5,null],
 ['OKEAN MIREL','JP','cargo',17.8,7,null],['MARLIN VANTA','LR','container',16.5,6,8],
 ['EMBER KELVO','AU','cargo',14.7,8,9],['DELTA AUREN','EG','tanker',13.2,9,null]
];
// All restriction labels, dates and actions below are training scenarios, not legal conclusions.
const scenarios=[
 ['تجميد أصول','Asset freeze','تقييد إتاحة الأموال والخدمات المرتبطة بالسفينة.','Restrictions on funds and services linked to the vessel.','إتاحة تمويل تجاري','Trade finance'],
 ['حظر نقل منتجات بترولية','Petroleum transport ban','نقل شحنات الوقود المحددة في القيد التدريبي.','Transport of fuels specified in the exercise.','نوع الشحنة ووثائق المنشأ','Cargo type and origin documents'],
 ['قيود دخول الموانئ','Port entry restrictions','منع الرسو في الموانئ المشمولة بسيناريو التدريب.','Berthing at ports covered by this scenario.','الموانئ المقصودة وسبب التوقف','Scheduled ports and purpose of call'],
 ['حظر تقديم خدمات التأمين','Insurance restrictions','إصدار أو تجديد تغطية تأمينية للسفينة.','Issuing or renewing insurance for this ship.','وثيقة التأمين والأطراف المؤمَّن عليها','Policy and insured parties'],
 ['قيود على التأجير','Chartering restrictions','إبرام أو تجديد عقود تأجير السفينة.','Signing or extending a vessel charter.','عقد الإيجار والمستأجر','Charter agreement and charterer'],
 ['قيود تزويد السفينة بالوقود','Bunkering restrictions','تقديم الوقود أو تمويله للسفينة المدرجة.','Supplying or financing fuel for this vessel.','مورّد الوقود وفواتير التزويد','Bunker supplier and invoices'],
 ['تقييد الدعم الفني','Technical assistance restrictions','تقديم خدمات الصيانة وقطع الغيار المحددة.','Specified maintenance services and spare parts.','نطاق أعمال الصيانة','Scope of maintenance work'],
 ['حظر نقل شحنة مقيّدة','Restricted cargo carriage','نقل أصناف محددة بموجب القيد الافتراضي.','Carriage of goods specified by the simulated entry.','بيان الشحنة ورموز السلع','Manifest and goods codes'],
 ['قيود خدمات الوساطة','Brokering restrictions','ترتيب صفقات نقل بحري مرتبطة بالسفينة.','Arranging maritime transactions involving this ship.','الوسطاء وأتعابهم','Brokers and their fees'],
 ['تقييد خدمات التمويل','Financing restrictions','تمويل إصلاح السفينة أو إعادة تجهيزها.','Financing vessel repairs or refitting.','غرض التمويل والمستفيد','Financing purpose and beneficiary']
];
const samples=rows.map(([name,flag,kind,speed,lane,scenario],i)=>{
 let [last,next,mid,future,after]=lanes[lane];
 const back=i>=10;
 if(back){[last,next]=[next,last];mid=mid.slice().reverse();future=null}
 const j=Math.floor(mid.length*(back?.55:.64)),path=[ports[last].xy,...mid.slice(0,j)],plan=[...mid.slice(j),ports[next].xy];
 if(future)plan.push(...after,ports[future].xy);
 const [x,y]=path.at(-1),[u,v]=plan[0],course=Math.round((Math.atan2((u-x)*Math.cos(y*Math.PI/180),v-y)*180/Math.PI+360)%360)%360;
 return {name,flag,kind,speed,course,last,next,future,path,plan,scenario,id:'IX-'+String(i+1).padStart(2,'0'),imo:'D-'+String(9001001+i),call:'IX'+(7100+i*11)}
});
const trainingList=samples.filter(s=>s.scenario!==null).map(s=>({
 imo:s.imo,flag:s.flag,call:s.call,name:s.name,record:'SIM-MAR-'+(101+s.scenario),caseId:s.scenario,
 date:'2026-'+String(s.scenario+1).padStart(2,'0')+'-12'
}));
const match=s=>trainingList.find(entry=>entry.imo===s.imo);

const $=id=>document.getElementById(id),txt=(id,value)=>$(id).textContent=value,el=(k,v)=>{const o=document.createElement(k);o.textContent=v;return o};
let ar=new URLSearchParams(location.search).get('lang')!=='en',current=samples[location.hash==='#goods'?1:0],playing=0,fraction=1,tab=['#goods','#check'].includes(location.hash)?location.hash.slice(1):'track',filter='all';
const t=(a,e)=>ar?a:e;
;
const chart=$('chart'),ctx=chart.getContext('2d'),view={x:0,y:0,z:0,w:0,h:0};
function point(s){return s?.point||s?.path?.at(-1)}
const deg=Math.PI/180, merc=y=>Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,y))*deg/2))/deg;
const paths=coast.map(([box,a])=>{let line=new Path2D();for(let i=0;i<a.length;i+=2)line[i?'lineTo':'moveTo'](a[i],-merc(a[i+1]));line.closePath();return {box,line}});
function locate([lon,lat]){return [(lon-view.x)*view.z+view.w*.5,(view.y-merc(lat))*view.z+view.h*.5]}
function fit(){
 const s=current,xy=point(s);
 if(!xy){view.x=16;view.y=18;view.z=view.w/385}
 else if(!s.path){view.x=xy[0];view.y=merc(xy[1]);view.z=Math.min(view.w/6,view.h/4.2)}
 else{
  const a=s.path.concat(s.plan),xs=a.map(d=>d[0]),ys=a.map(d=>merc(d[1]));
  view.x=(Math.max(...xs)+Math.min(...xs))*.5;view.y=(Math.max(...ys)+Math.min(...ys))*.5;
  view.z=Math.min((view.w-128)/(Math.max(...xs)-Math.min(...xs)),(view.h-106)/(Math.max(...ys)-Math.min(...ys)));
 }
 draw()
}
function draw(){
 const c=ctx,{w,h,z,x,y}=view;if(!w||!z)return;
 const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#092b49');grad.addColorStop(1,'#07334a');c.fillStyle=grad;c.fillRect(0,0,w,h);
 const grid=10**Math.floor(Math.log10(140/z));let step=grid*z;if(step<42)step*=5;
 c.strokeStyle='#8ecfee16';c.lineWidth=1;c.beginPath();
 for(let i=(w/2-x*z)%step;i<w;i+=step){c.moveTo(i,0);c.lineTo(i,h)}
 for(let i=(h/2+y*z)%step;i<h;i+=step){c.moveTo(0,i);c.lineTo(w,i)}c.stroke();
 c.save();c.translate(w/2-x*z,h/2+y*z);c.scale(z,z);c.lineWidth=1/z;c.fillStyle='#255367';c.strokeStyle='#548191';
 for(const {box:b,line} of paths){if(b[2]<x-w/(2*z)||b[0]>x+w/(2*z)||merc(b[3])<y-h/(2*z)||merc(b[1])>y+h/(2*z))continue;c.fill(line);c.stroke(line)}c.restore();
 if(!current||!point(current))return;
 const s=current,a=s.path||[s.point],j=fraction*(a.length-1),i=Math.floor(j),b=a[i],d=a[i+1]||b,xy=[b[0]+(d[0]-b[0])*(j-i),b[1]+(d[1]-b[1])*(j-i)];
 const stroke=(l,color,dash)=>{c.strokeStyle=color;c.lineWidth=3;c.lineJoin='round';c.setLineDash(dash);c.beginPath();l.forEach((u,k)=>c[k?'lineTo':'moveTo'](...locate(u)));c.stroke();c.setLineDash([])};
 function circle(px,py,r,color){c.beginPath();c.arc(px,py,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
 function label(px,py,str,color,side){
  c.font='bold '+(w<450?12:14)+'px Segoe UI,Arial';let wid=c.measureText(str).width+18;
  let left=Math.min(w-wid-6,Math.max(6,side==='left'?px-wid-13:side==='right'?px+13:px-wid/2)),top=side?py-14:py+18;
  if(!side&&top>h-27)top=py-44;
  c.fillStyle='#072035f0';c.beginPath();c.roundRect(left,top,wid,28,7);c.fill();c.fillStyle=color;c.textAlign='center';c.fillText(str,left+wid/2,top+19);
 }
 if(s.path){
  stroke(a,'#387484',[]);stroke([...a.slice(0,i+1),xy],'#45f3cb',[]);stroke([a.at(-1),...s.plan],'#ffd172',[6,6]);
  [s.last,s.next,s.future].filter(Boolean).forEach((id,n)=>{const v=ports[id],[u,r]=locate(v.xy);if(u<0||r<0||u>w||r>h)return;
    let col=n?'#ffd172':'#66f5d6';circle(u,r,9,'#061e34');circle(u,r,5,col);
    label(u,r,t(v.a,v.e),col,u>w*.62?'left':'right')
  })
 }
 const [px,py]=locate(xy);view.marker=[px,py];
 c.save();c.translate(px,py);const hdg=(i<a.length-1)?Math.atan2(d[0]-b[0],merc(d[1])-merc(b[1])):(s.heading??s.course??0)*deg;
 c.rotate(hdg);circle(0,0,29,'#42f6d01c');circle(0,0,20,'#42f6d033');
 c.fillStyle='#ffffff';c.strokeStyle='#061f34';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-21);c.lineTo(8,-9);c.lineTo(8,15);c.lineTo(-8,15);c.lineTo(-8,-9);c.closePath();c.fill();c.stroke();c.fillStyle='#009a92';c.fillRect(-5,-8,10,13);c.fillStyle='#09243a';c.fillRect(-5,7,10,4);c.restore();
 if(!playing&&px>=0&&px<=w&&py>=0&&py<=h)label(px,py,s.name,'#fff');
 $('coords').textContent=fmt(xy[1],'N','S')+'  /  '+fmt(xy[0],'E','W')
}
function fmt(n,a,b){return Math.abs(n).toFixed(3)+'°'+(n>=0?a:b)}
function resize(){const d=Math.min(2,devicePixelRatio||1);view.w=chart.clientWidth;view.h=chart.clientHeight;chart.width=view.w*d;chart.height=view.h*d;ctx.setTransform(d,0,0,d,0,0);fit()}
function zoom(f){view.z=Math.max(view.w/385,Math.min(4000,view.z*f));draw()}
$('plus').onclick=()=>zoom(1.5);$('minus').onclick=()=>zoom(.66);$('home').onclick=fit;
let drag;
chart.onpointerdown=e=>{chart.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,view.x,view.y]};
chart.onpointermove=e=>{if(!drag)return;view.x=drag[2]-(e.clientX-drag[0])/view.z;view.y=drag[3]+(e.clientY-drag[1])/view.z;draw()};
chart.onlostpointercapture=()=>drag=null;
chart.onkeydown=e=>{const k=e.key;if(k==='+'||k==='=')zoom(1.5);else if(k==='-')zoom(.66);else if(k==='Home')fit();else if(k.startsWith('Arrow')){view.x+=({'ArrowRight':1,'ArrowLeft':-1}[k]||0)*50/view.z;view.y+=({'ArrowUp':1,'ArrowDown':-1}[k]||0)*50/view.z;draw()}else return;e.preventDefault()};
new ResizeObserver(resize).observe(chart);
function stop(){cancelAnimationFrame(playing);playing=0;fraction=1;$('play').textContent=t('إعادة الرحلة ◀','▶ Replay');draw()}
$('play').onclick=()=>{if(playing)return stop();let start=performance.now();$('play').textContent=t('إنهاء ■','■ Stop');function run(now){fraction=Math.min(1,(now-start)/6000);if(fraction>=1)return stop();draw();playing=requestAnimationFrame(run)}playing=requestAnimationFrame(run)};
;
function icon(code,size=20){
 const d={box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5V14',ship:'M3 14l9-4 9 4-3 6H6z M6 12V6h12v6M10 6V3h4v3M12 10v9',trace:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',shield:'M12 2l9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6zM8 12l3 3 5-6',alert:'M12 2L2 20h20zM12 9v4m0 3v1',search:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',print:'M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6zM17 11h1'};
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d[code]+'"/></svg>'
}
const lab=(id,ico,label)=>$(id).innerHTML=icon(ico,18)+label;
const flag=code=>new Intl.DisplayNames([ar?'ar':'en'],{type:'region'}).of(code);
const type=s=>({cargo:t('بضائع عامة','General cargo'),container:t('حاويات','Container ship'),tanker:t('ناقلة','Tanker')})[s.kind];
const portname=id=>t(ports[id].a,ports[id].e);
const verdict=r=>r?t('تطابق مؤكّد','Confirmed match'):t('لا تطابق','No match');
function list(){
 $('list').replaceChildren();
 for(const id of ['all','hits','clear'])$(id).setAttribute('aria-pressed',id===filter);
 for(const s of samples){
  const r=match(s);
  if(filter==='hits'&&!r||filter==='clear'&&r)continue;
  const btn=el('button','');btn.className='vessel';btn.setAttribute('aria-current',s===current);btn.dataset.id=s.id;
  btn.setAttribute('aria-label',s.name+' · '+verdict(r));btn.title=verdict(r);
  btn.innerHTML='<span class="ico">'+icon('ship')+'</span><div><b dir="ltr">'+s.name+'</b><small>'+portname(s.last)+' '+t('←','→')+' '+portname(s.next)+'</small></div><span class="symbol '+(r?'hit':'clear')+'">'+(r?'!':'✓')+'</span>';
  btn.onclick=()=>choose(s,true);
  $('list').append(btn)
 }
}
function detail(){
 const s=current,r=match(s),c=r?scenarios[r.caseId]:null,scope=r?t(c[0],c[1]):t('لا يوجد قيد مطابق','No matching entry');
 const summary=r?t('أوقف المعاملة في المثال وأحِلها لمسؤول الالتزام.','Place the example transaction on hold and refer it to compliance.'):t('لم يظهر قيد مطابق ضمن مجموعة التدريب.','No matching entry was found in the training records.');
 const fields=[[t('معرّف السفينة','Vessel ID'),s.imo,r?.imo],[t('الاسم','Name'),s.name,r?.name],[t('العلم','Flag'),flag(s.flag),r&&flag(r.flag)],[t('نداء الراديو','Call sign'),s.call,r?.call]];
 const rows=fields.map(([k,v,x])=>'<tr><td>'+k+'</td><td><bdi>'+v+'</bdi></td><td><bdi>'+(x||'—')+'</bdi></td>'+(r?'<td class="mark">'+(v===x?'✓':'≠')+'</td>':'')+'</tr>').join('');
 const desc=r?t(c[2],c[3]):t('تمت مقارنة معرّف السفينة بالقيود العشرة في هذه المحاكاة.','The vessel ID was checked against all ten simulated entries.');
 const action=r?t('راجع مع مسؤول الالتزام ','Review with compliance: ')+t(c[4],c[5])+t('، وسجّل نتيجة المراجعة قبل أي قرار.','. Record the review before any decision.'):t('تابع مراجعة مستندات الشحنة والأطراف والملكية. عدم تطابق السفينة لا يحسم قبول المعاملة.','Continue with shipment documents, counterparties and ownership. This result alone does not approve the transaction.');
 $('screen').innerHTML=`
 <div class="verdict ${r?'hit':'clear'}">${icon(r?'alert':'shield',33)}<div><strong>${verdict(r)} · ${t('محاكاة','Simulation')}</strong><p>${summary}</p></div><span dir="ltr" class="ref">DEMO / ${s.id}</span></div>
 <div class="cols"><div class="facts"><h3>${t('تفاصيل القيد التجريبي','Simulated restriction')}</h3><div class="reason">${scope}</div><p>${desc}</p>
 <div class="row"><span>${t('مجموعة الفحص','Screening set')}</span><bdi>IX Marine · DEMO</bdi></div>
 <div class="row"><span>${t('مرجع القيد','Entry reference')}</span><bdi>${r?.record||'—'}</bdi></div>
 <div class="row"><span>${t('تاريخ الإدراج الافتراضي','Illustrative listing date')}</span><bdi>${r?.date||'—'}</bdi></div></div>
 <div class="result-table"><h3>${t('مقارنة بيانات الهوية','Identity comparison')}</h3><table><thead><tr><th>${t('الحقل','Field')}</th><th>${t('السفينة','Vessel')}</th><th>${t('القيد','Entry')}</th>${r?'<th>✓</th>':''}</tr></thead><tbody>${rows}</tbody></table>
 <p>${r?t('سبب النتيجة هو تطابق المعرّف التجريبي مع القيد. الاسم والعلم ونداء الراديو بيانات مساندة.','The demo identifier matches the entry. Name, flag and call sign support that match.'):t('لم يُعثر على المعرّف في القائمة التجريبية. لم تُفحص الملكية أو الأطراف المرتبطة.','The ID is absent from the training list. Ownership and related parties were not screened.')}</p></div></div>
 <div class="tip"><b>${t('الخطوة التالية في السيناريو','Next step in the scenario')}</b><p>${action}</p></div>
 <div class="actionline"><button id="go-goods" class="mini">${icon('box',16)}${t('افحص بضاعة الشحنة','Screen the cargo')}</button><button id="print" class="mini">${icon('print',16)}${t('طباعة النتيجة أو حفظ PDF','Print or save PDF')}</button><span>${t('هذه نتيجة تدريبية ولا تصلح للاستخدام المصرفي.','Training result only. Not for banking decisions.')}</span></div>`;
 $('go-goods').onclick=()=>openGoods();$('print').onclick=()=>window.print()
}
function show(pane,focus=false){
 tab=pane;stop();
 for(const id of ['track','check','goods']){const selected=id===tab;$(id).setAttribute('aria-selected',selected);$(id).tabIndex=selected?0:-1}
 $('mapView').hidden=tab!=='track';$('screen').hidden=tab!=='check';
 $('cargoView').hidden=tab!=='goods';document.body.dataset.active=tab;
 if(tab==='goods')cargoRender();
 const hash=tab==='track'?'':'#'+tab;
 if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash);
 txt('read',tab==='goods'?t('خدمات فحص السلع ←','Explore goods screening →'):t('خدمات تمويل التجارة والسفن ←','Explore trade finance services →'));
 $('read').href=(tab==='goods'?'/dual-use-goods-screening-egypt':'/vessel-tracking-screening-egypt')+t('','-en')+'.html';
 if(tab==='track')resize();
 if(focus)$(pane).focus({preventScroll:true})
}
function render(){
 const s=current,r=match(s);
 txt('ship',s.name);$('shipicon').innerHTML=icon('ship',25);
 $('meta').innerHTML=type(s)+' · '+flag(s.flag)+' · <bdi>'+s.imo+'</bdi>';
 $('outcome').className='pill '+(r?'hit':'clear');lab('outcome',r?'alert':'shield',t('السفينة · ','Vessel · ')+verdict(r));
 $('numbers').innerHTML='<div><span class="label">'+t('السرعة','Speed')+'</span><b>'+s.speed+' kn</b></div><div><span class="label">'+t('الاتجاه','Course')+'</span><b>'+s.course+'°</b></div>';
 txt('trip',t('محطات الرحلة','Voyage timeline'));$('itinerary').replaceChildren();
 const item=(id,label,c)=>{let n=el('li','');n.className=c;n.append(el('b',id?portname(id):t('في البحر','At sea')),el('small',label+(id?' · '+id:'')));$('itinerary').append(n)};
 item(s.last,t('ميناء المغادرة','Departure'),'');item(null,t('موقع السفينة في المثال','Simulated position'),'here');item(s.next,t('الميناء التالي','Next port'),'next');if(s.future)item(s.future,t('محطة مخططة','Planned port'),'next');
 txt('age',t('اضغط على السفينة في الخريطة لعرض نتيجة الفحص.','Select the ship on the map to see the screening result.'));
 lab('scan','shield',t('عرض فحص العقوبات','View screening'));
 $('bar').dir=t('rtl','ltr');$('legend').innerHTML='<span><i></i>'+t('مسار توضيحي','Sample track')+'</span><span><i class="dash"></i>'+t('مخطّط','Planned')+'</span>';
 chart.setAttribute('aria-label',s.name+' · '+portname(s.last)+' / '+portname(s.next)+' · '+t('اضغط إدخال للفحص','Press Enter for screening'));
 detail();show(tab)
}
function drawer(open){
 $('fleet').classList.toggle('open',open);$('shade').classList.toggle('show',open);$('pickMobile').setAttribute('aria-expanded',open);
 for(const n of document.querySelectorAll('header,.intro,#workspace,.foot'))n.inert=open;
 if(open)$('close').focus();else if(innerWidth<=980)$('pickMobile').focus({preventScroll:true})
}
function choose(s,fromList=false){
 current=s;txt('message','');$('q').value='';drawer(false);
 if(!fromList)filter='all';
 render();
 if(fromList){for(const b of $('list').children)b.setAttribute('aria-current',b.dataset.id===s.id)}
 else{list();$('list').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'})}
 if(innerWidth<=980)$('workspace').scrollIntoView({block:'start'})
}
function openGoods(){show('goods',true);if(innerWidth<=980)$('workspace').scrollIntoView({block:'start'})}
$('goods').onclick=openGoods;
addEventListener('hashchange',()=>show(['#goods','#check'].includes(location.hash)?location.hash.slice(1):'track'));
function inspect(){show('check',true);if(innerWidth<=980)$('workspace').scrollIntoView({block:'start'})}
$('track').onclick=()=>show('track');$('check').onclick=inspect;$('outcome').onclick=inspect;$('scan').onclick=inspect;
const panes=['track','check','goods'];
for(const k of panes)$(k).onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
 e.preventDefault();
 const step=(e.key==='ArrowRight')===ar?-1:1;
 show(e.key==='Home'?panes[0]:e.key==='End'?panes[2]:panes[(panes.indexOf(tab)+3+step)%3],true)
};
$('pickMobile').onclick=()=>drawer(true);$('shade').onclick=$('close').onclick=()=>drawer(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('fleet').classList.contains('open'))drawer(false)});
addEventListener('resize',()=>{if(innerWidth>980&&$('fleet').classList.contains('open'))drawer(false)});
for(const key of ['all','hits','clear'])$(key).onclick=()=>{
 filter=key;
 if(key!=='all' && Boolean(match(current))!==(key==='hits')){
  current=samples.find(s=>Boolean(match(s))===(key==='hits'));render()
 }
 txt('message','');list();$('list').scrollTop=0
};
let down;
chart.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
chart.addEventListener('click',e=>{
 const [x,y]=view.marker||locate(point(current)),rect=chart.getBoundingClientRect();
 if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<8&&Math.hypot(e.clientX-rect.left-x,e.clientY-rect.top-y)<32)inspect()
});
chart.addEventListener('keydown',e=>{if(e.key==='Enter')inspect()});
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const quotaKey='ix-maritime-fleet-2';let fallback={};
function quota(){let d;try{d=JSON.parse(localStorage.getItem(quotaKey))}catch{}d=d||fallback;return d.day===today()?Math.max(0,5-d.used):5}
function meter(){
 const n=quota();txt('left',t('بحث متبقٍ اليوم ','Searches left today ')+n+' / 5');$('submit').disabled=!n;
 txt('hint',n?t('تصفّح الأمثلة مجانًا','Browse all samples freely'):t('استخدم قائمة السفن حتى الغد','Browse the fleet until tomorrow'))
}
function ui(){
 document.documentElement.dir=t('rtl','ltr');document.documentElement.lang=t('ar','en');
 document.title=t('تتبّع السفن وفحص السلع','Vessel & goods screening')+' | Integrys';
 txt('title',t('تتبّع السفن وفحص السلع','Vessel & goods screening'));
 txt('sub',t('اختر سفينة من ٢٠ مثالًا، وغيّر بنود الشحنة لتعرف سبب الإيقاف أو المراجعة.','Choose one of 20 fictional vessels. Change the cargo to see what triggers a hold or review.'));
 txt('language',t('English','العربية'));txt('cta',t('تواصل معنا','Contact us'));
 lab('submit','search',t('بحث','Find'));$('q').placeholder=t('اسم السفينة أو المعرّف','Vessel name or ID');$('q').setAttribute('aria-label',$('q').placeholder);
 txt('choose',t('سفن التجربة','Demo fleet'));txt('all',t('الكل','All'));txt('hits',t('تطابق · ١٠','Hits · 10'));txt('clear',t('لا تطابق · ١٠','Clear · 10'));
 lab('pickMobile','list',t('السفن (٢٠)','Fleet (20)'));lab('track','trace',t('تتبّع السفينة','Vessel Tracking'));lab('check','shield',t('فحص العقوبات','Vessel Screening'));lab('goods','box',t('فحص السلع ذات الاستخدام المزدوج','Dual Use Goods Screening'));
 for(const [id,k] of [['plus',t('تكبير','Zoom in')],['minus',t('تصغير','Zoom out')],['home',t('توسيط','Fit voyage')],['close',t('إغلاق','Close')]])$(id).setAttribute('aria-label',k);
 txt('fine',t('محاكاة تدريبية بالكامل. لا توجد بيانات حيّة أو قوائم عقوبات رسمية. حد البحث المكتوب ٥ مرات يوميًا لكل متصفح بتوقيت القاهرة.','Fully simulated. No live data or official lists. Five typed searches per browser per day, Cairo time.'));

 txt('message','');meter();list();render()
}
$('language').onclick=()=>{ar=!ar;history.replaceState(null,'',location.pathname+(ar?'':'?lang=en')+location.hash);ui()};
$('lookup').onsubmit=async e=>{
 e.preventDefault();const q=$('q').value.toUpperCase().replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[\s-]/g,'');
 if(!q)return;
 const hits=samples.filter(s=>[s.imo,s.imo.slice(2),s.name,s.call,s.id].some(k=>k.replace(/[\s-]/g,'').includes(q)));
 if(hits.length!==1){txt('message',hits.length?t('الاسم يطابق أكثر من سفينة. اكتب اسمًا أطول أو اختر من القائمة.','Multiple matches. Enter more characters or select a ship.'):t('لم نجد سفينة في هذه الأمثلة. اختر من قائمة السفن التجريبية.','No such sample. Choose a vessel from the demo fleet.'));return}
 const run=()=>{const left=quota();if(!left)return;fallback={day:today(),used:6-left};try{localStorage.setItem(quotaKey,JSON.stringify(fallback))}catch{}choose(hits[0])};
 if(navigator.locks)await navigator.locks.request(quotaKey,run);else run();meter()
};
addEventListener('storage',meter);setInterval(meter,30000);ui();
