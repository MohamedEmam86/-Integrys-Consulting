// Illustrative scenarios only. Codes and outcomes belong to this exercise.
const cargoGroups=[
 ['مراجعة فنية','Technical review','review'],
 ['دون ملاحظة','No flags','clear'],
 ['حظر مؤكد في المثال','Prohibited in example','hold']
];
const goods=[
 // Description, use, document to confirm, scenario, quantity
 ['كاميرات تصوير حراري','Thermal imaging cameras','فحص سخونة لوحات الكهرباء','Inspect electrical panels for overheating','نشرة الطراز ومواصفات التصوير','Model and imaging specification sheet',0,4],
 ['ماكينات تشغيل مبرمجة','Programmable machine tools','تصنيع قوالب التعبئة','Manufacture packaging moulds','بيان الطراز ووظائف التشغيل','Model and machining functions',0,2],
 ['وحدات اتصالات مشفّرة','Encrypted communications units','ربط مخازن الشركة','Connect company warehouses','وصف المنتج ووظائف الحماية','Product and security features',0,12],
 ['حساسات حركة صناعية','Industrial motion sensors','متابعة حركة خط الإنتاج','Monitor a production line','مواصفات الحساس وتطبيقه','Sensor specification and application',0,14],
 ['معدات مسح جوّي','Aerial surveying equipment','مسح الأراضي الزراعية','Survey farmland','بيانات الطراز ونطاق الاستخدام','Equipment model and intended use',0,3],
 ['وحدات قياس بصرية','Optical measuring units','فحص جودة العبوات','Inspect packaging quality','تقرير وظائف القياس','Description of measurement functions',0,7],
 ['كراسٍ مكتبية','Office chairs','تجهيز فرع إداري','Furnish a branch office','فاتورة الأثاث التفصيلية','Itemised furniture invoice',1,45],
 ['صناديق تعبئة كرتونية','Cardboard boxes','تعبئة المنتجات الورقية','Pack paper products','وصف العبوات بالفاتورة','Carton description on invoice',1,500],
 ['ماكينات خياطة منزلية','Domestic sewing machines','تجهيز مشغل ملابس','Equip a clothing workshop','كتالوج ماكينة الخياطة','Sewing machine catalogue',1,20],
 ['مناشف قطنية','Cotton towels','توريد مفروشات لفندق','Supply hotel linen','قائمة التعبئة','Packing list',1,200],
 ['أرفف خشبية','Wooden shelving','عرض منتجات متجر','Fit out a retail shop','وصف الأرفف بالفاتورة','Invoice description',1,18],
 ['أكواب خزفية','Ceramic mugs','توريد أدوات لمقهى','Supply a café','فاتورة التوريد','Supply invoice',1,120],
 ['حقائب مدرسية','School bags','تجهيز مكتبة مدرسية','Supply a school shop','قائمة الأصناف','Item list',1,95],
 ['دفاتر ورقية','Paper notebooks','توريد مستلزمات مكتبية','Supply office stationery','بيان الأصناف','Item breakdown',1,800],
 ['مصابيح مكتبية','Desk lamps','تجهيز قاعة قراءة','Furnish a reading room','دليل المنتج','Product manual',1,32],
 ['عربات تسوّق','Shopping trolleys','تجهيز سوق تجاري','Equip a supermarket','فاتورة الشراء','Purchase invoice',1,68],
 ['وحدة تحكم · IX-C17','Control unit · IX-C17','تجهيز خط تجميع','Equip an assembly line','هوية الطراز','Model identity',2,6],
 ['منظومة ملاحة · IX-N18','Navigation unit · IX-N18','تجهيز مركب خدمات','Equip a service vessel','مستند تعريف الوحدة','Equipment identification document',2,2],
 ['وحدة إرسال · IX-T19','Transmitter · IX-T19','مشروع ربط صناعي','Industrial connectivity project','شهادة تعريف المنتج','Product identification certificate',2,9],
 ['منصة قياس · IX-M20','Measurement platform · IX-M20','تجهيز معمل جودة','Equip a quality lab','شهادة الطراز','Model certificate',2,1]
];
const newLine=(index)=>({index,qty:String(goods[index][7]),spec:goods[index][6]===1,end:goods[index][6]===1});
let invoice=[newLine(0)],activeLine=0;
const groupName=g=>t(cargoGroups[g][0],cargoGroups[g][1]);
const itemName=g=>t(g[0],g[1]);
const itemId=i=>'DG-'+String(i+1).padStart(2,'0');
const validQty=l=>/^[1-9][0-9]{0,4}$/.test(l.qty);
function itemStatus(l){
 const group=goods[l.index][6];
 if(group===2)return 'hold';
 if(!validQty(l)||!l.spec||!l.end||group===0)return 'review';
 return 'clear'
}
function decision(){
 const shipHit=!!match(current),states=invoice.map(itemStatus);
 const held=states.filter(x=>x==='hold').length,manual=states.filter(x=>x==='review').length;
 return {shipHit,held,manual,state:shipHit||held?'hold':manual?'review':'clear'}
}
function statusText(state){
 return {hold:t('إيقاف','Hold'),review:t('مراجعة','Review'),clear:t('دون ملاحظة','No flags')}[state]
}
function reason(l){
 const g=goods[l.index],parts=[];
 if(g[6]===2)parts.push(t('تطابق الطراز مع حظر مؤكد في القائمة الافتراضية','Model matches a simulated prohibition')+' ('+itemId(l.index)+').');
 if(!validQty(l))parts.push(t('أدخل كمية صحيحة من ١ إلى ٩٩٩٩٩.','Enter 1 to 99,999 units.'));
 if(!l.spec)parts.push(t('المطلوب: ','Request: ')+t(g[4],g[5])+'.');
 if(!l.end)parts.push(t('اطلب بيان المستخدم النهائي والغرض من الاستخدام.','Request the end-user and end-use statement.'));
 if(g[6]===0)parts.push(t('يحتاج الطراز لمراجعة مختص لتحديد ما إذا كانت مواصفاته تخضع لقيود.','A specialist must assess the model specifications for potential controls.'));
 return parts.join(' ')||t('اكتملت مستندات المثال ولم يظهر قيد على هذا البند.','Sample documents are complete. No restriction was flagged for this line.')
}
function decisionText(d){
 const a=[];
 if(d.shipHit)a.push(t('تطابق مؤكّد للسفينة','Confirmed vessel match'));
 if(d.held)a.push(t('بنود محظورة','Prohibited lines')+' ('+d.held+')');
 if(d.manual)a.push(t('بنود تنتظر المراجعة','Lines awaiting review')+' ('+d.manual+')');
 return a.join(' · ')||t('لا تطابق للسفينة ولا ملاحظات على بنود الشحنة في هذا المثال.','No vessel match or goods flags in this example.')
}
function badgeFor(state){return '<span class="du-badge '+state+'">'+statusText(state)+'</span>'}
function cargoRender(){
 const l=invoice[activeLine],g=goods[l.index];
 const options=cargoGroups.map((group,j)=>'<optgroup label="'+groupName(j)+'">'+goods.map((v,i)=>v[6]===j?'<option value="'+i+'" '+(i===l.index?'selected':'')+'>'+itemId(i)+' · '+itemName(v)+'</option>':'').join('')+'</optgroup>').join('');
 $('cargoView').innerHTML=`
 <div class="du-layout">
 <div class="du-form">
   <div class="row"><h3>${t('فاتورة الشحنة','Shipment invoice')}</h3><button id="du-reset">${t('إعادة المثال','Reset example')}</button></div>
   <div id="du-lines"></div>
   <div class="du-selects"><label>${t('الصنف التدريبي','Sample item')}<select id="du-select">${options}</select></label>
   <label>${t('الكمية','Units')}<input id="du-qty" type="text" inputmode="numeric" maxlength="5" dir="ltr" aria-describedby="du-qty-hint"></label></div>
   <p id="du-qty-hint" hidden>${t('أدخل عددًا صحيحًا موجبًا.','Enter a positive whole number.')}</p>
   <p class="du-use">${t('الغرض المعلن','Declared use')} · ${t(g[2],g[3])}</p>
   <fieldset><legend>${t('المستندات المتاحة','Documents available')}</legend>
    <label><input id="du-spec" type="checkbox" ${l.spec?'checked':''}>${t(g[4],g[5])}</label>
    <label><input id="du-end" type="checkbox" ${l.end?'checked':''}>${t('بيان المستخدم النهائي والاستخدام','End-user and end-use statement')}</label></fieldset>
   <div class="row du-actions"><button class="mini" id="du-add" ${invoice.length>=5?'disabled':''}>${t('＋ إضافة بند','＋ Add line')}</button><button class="mini" id="du-delete" ${invoice.length===1?'disabled':''}>${t('حذف البند','Remove line')}</button></div>
 </div>
 <div class="du-right">
  <div id="du-decision" aria-live="polite"></div>
  <div id="du-detail"></div>
  <div class="du-actions"><button class="mini" id="du-switch">${icon('ship',17)}${t('جرّب سفينة أخرى بنفس البضاعة','Compare another vessel with this cargo')}</button></div>
 </div></div>
 <div class="du-bottom"><button class="mini" id="du-print">${icon('print',17)}${t('طباعة التقرير المجمّع أو حفظ PDF','Print shipment report or save PDF')}</button>
 <span>${t('محاكاة فقط. التصنيفات والقيود افتراضية، ولا تمثّل تصريحًا أو قرارًا رقابيًا.','Simulation only. Fictional controls and classifications do not constitute clearance.')}</span></div>
 <div id="du-report"></div>`;
 $('du-qty').value=l.qty;
 $('du-select').onchange=e=>{invoice[activeLine]=newLine(Number(e.target.value));cargoRender();$('du-select').focus({preventScroll:true})};
 $('du-qty').oninput=e=>{l.qty=e.target.value.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));cargoUpdate()};
 $('du-spec').onchange=e=>{l.spec=e.target.checked;cargoUpdate()};
 $('du-end').onchange=e=>{l.end=e.target.checked;cargoUpdate()};
 $('du-add').onclick=()=>{if(invoice.length>=5)return;activeLine=invoice.length;invoice.push(newLine([6,16,1,7,17].find(i=>!invoice.some(l=>l.index===i))));cargoRender();$('du-select').focus({preventScroll:true})};
 $('du-delete').onclick=()=>{if(invoice.length===1)return;invoice.splice(activeLine,1);activeLine=Math.min(activeLine,invoice.length-1);cargoRender()};
 $('du-reset').onclick=()=>{invoice=[newLine(0)];activeLine=0;cargoRender()};
 $('du-print').onclick=()=>window.print();
 $('du-switch').onclick=()=>{
  const other=samples.find(s=>!!match(s)!==!!match(current)&&s.kind!=='tanker')||samples[0];
  choose(other);$('du-switch').focus({preventScroll:true})
 };
 cargoUpdate()
}
function cargoUpdate(){
 const d=decision(),l=invoice[activeLine],g=goods[l.index],ship=current;
 $('du-qty').setAttribute('aria-invalid',!validQty(l));$('du-qty-hint').hidden=validQty(l);
 $('du-lines').innerHTML=invoice.map((line,i)=>`<button class="du-line" aria-pressed="${i===activeLine}"><span>${i+1}. ${itemName(goods[line.index])}</span>${badgeFor(itemStatus(line))}</button>`).join('');
 Array.from($('du-lines').children).forEach((b,i)=>b.onclick=()=>{activeLine=i;cargoRender();$('du-lines').children[i].focus({preventScroll:true})});
 const instruct=d.state==='hold'?t('أوقف العملية كاملة وأحلها لمسؤول الالتزام في هذا السيناريو.','Hold the entire transaction and refer it to compliance in this scenario.'):d.state==='review'?t('راجع البنود المعلّقة قبل اتخاذ القرار.','Resolve pending lines before making a decision.'):t('استكمل فحص الأطراف ومستندات المعاملة.','Continue reviewing counterparties and transaction records.');
 $('du-decision').className='du-summary '+d.state;
 $('du-decision').innerHTML=`<div class="du-heading">${icon(d.state==='clear'?'shield':'alert',24)} <strong>${t('نتيجة الشحنة','Shipment result')} · ${statusText(d.state)}</strong></div><p>${decisionText(d)}</p><b>${instruct}</b>`;
 $('du-detail').innerHTML=`<div class="row"><b>${t('السفينة','Vessel')}</b><bdi>${ship.name}</bdi></div>
  <div class="row"><span>${t('فحص السفينة','Vessel screening')}</span><button id="du-show-ship">${verdict(match(ship))} ${ar?'←':'→'}</button></div>
  <div class="row"><span>${t('البند المحدد','Selected line')} · ${itemId(l.index)}</span>${badgeFor(itemStatus(l))}</div>
  <p>${reason(l)}</p>`;
 $('du-show-ship').onclick=inspect;
 const yes=v=>v?t('متاح','Yes'):t('ناقص','Missing');
 $('du-report').innerHTML=`<h3>${t('تقرير الشحنة التجريبي','Simulated shipment report')} · ${ship.id}</h3>
 <p>${portname(ship.last)} ${ar?'←':'→'} ${portname(ship.next)} · ${verdict(match(ship))} ${d.shipHit?' · '+t(...scenarios[ship.scenario].slice(0,2)):''}</p>
 <p>${statusText(d.state)} · ${decisionText(d)} · ${instruct}</p>
 <table><thead><tr>${[t('بند','Line'),t('الكمية','Units'),t('المستندات','Documents'),t('النتيجة والسبب','Outcome and reason')].map(x=>'<th>'+x+'</th>').join('')}</tr></thead>
 <tbody>${invoice.map(line=>{const a=goods[line.index];return `<tr><td>${itemId(line.index)} · ${itemName(a)}<br>${t(a[2],a[3])}</td><td>${validQty(line)?line.qty:'—'}</td><td>${t(a[4],a[5])} · ${yes(line.spec)}<br>${t('إفادة الاستخدام','End use')} · ${yes(line.end)}</td><td><b>${statusText(itemStatus(line))}</b> · ${reason(line)}</td></tr>`}).join('')}</tbody></table>`
}
