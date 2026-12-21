/* Standalone product walkthrough. Only preset examples, no storage, no network. */
(()=>{
'use strict';
const root=document.getElementById('console');
if(!root)return;
const ar=document.documentElement.lang==='ar',t=(en,arabic)=>ar?arabic:en;
const scenarios=[
 [t('Procurement','المشتريات'),t('Undisclosed interest','تعارض مصالح محتمل'),t('One supplier keeps winning orders. A member of the purchasing team may be related to its owner.','يتكرر إسناد الطلبات إلى مورد واحد. قد تكون هناك صلة قرابة بين مالكه وأحد أعضاء فريق المشتريات.'),
 t('Which order can we review first?','ما رقم الطلب الذي يمكننا مراجعته أولًا؟'),t('Start with order PO-184 and the evaluation sheet.','ابدأوا بالطلب PO-184 ونموذج تقييم العروض.'),t('Procurement review','مراجعة المشتريات'),t('Refer bidding records for an independent review.','إحالة سجلات العروض إلى مراجعة مستقلة.')],
 [t('Finance','المالية'),t('Duplicate expense','مصروف مكرر'),t('The same travel receipt appears in two expense claims for one trip.','يظهر إيصال السفر نفسه في طلبي تعويض عن رحلة واحدة.'),t('Which claims appear to overlap?','ما الطلبان اللذان قد يتداخلان؟'),t('Claims EX-41 and EX-59 refer to the same journey.','الطلبان EX-41 وEX-59 يخصان الرحلة نفسها.'),t('Internal audit','المراجعة الداخلية'),t('Ask finance to reconcile both claims before payment.','مطالبة المالية بمطابقة الطلبين قبل السداد.')],
 [t('Conduct','السلوك المهني'),t('Pressure to change a record','ضغط لتغيير سجل'),t('A manager asked a colleague to change the date of an inspection after it took place.','طلب مدير من أحد الزملاء تغيير تاريخ التفتيش بعد إجرائه.'),t('Which inspection log should we check?','أي سجل تفتيش نراجعه؟'),t('The draft and final versions of log IN-12.','المسودة والنسخة النهائية للسجل IN-12.'),t('Ethics team','فريق السلوك المهني'),t('Request an independent comparison of the two versions.','طلب مقارنة مستقلة للنسختين.')]
];
const roles=[t('Reporter','المبلّغ'),t('Investigator','المحقق'),t('Management','الإدارة')];
const states=[t('Draft','مسودة'),t('Received','مستلم'),t('Assigned','تم الإسناد'),t('Awaiting reply','بانتظار الرد'),t('Reply received','وصل الرد'),t('Escalated','تم التصعيد'),t('Closed','مغلق')];
const steps=[t('Send sample report','إرسال البلاغ التجريبي'),t('Assign case','إسناد البلاغ'),t('Ask for clarification','طلب توضيح'),t('Reply with sample','إرسال الرد التجريبي'),t('Escalate for review','التصعيد للمراجعة'),t('Record outcome & close','توثيق النتيجة والإغلاق'),t('View summary','عرض الملخص')];
const stageRoles=[0,1,1,0,1,1,2];
let pick=0,role=0,stage=0,playing=false,timer;
const panel=root.querySelector('[data-panel]'), controls=root.querySelector('[data-controls]'),tabs=root.querySelector('[data-tabs]');
const id=()=>'SU-0'+(184+pick);
function el(p,tag,text,cls){
 const x=document.createElement(tag);
 if(cls)x.className=cls;
 if(text!==undefined)x.textContent=text;
 p.append(x);return x;
}
function button(p,label,fn,cls=''){
 const b=el(p,'button',label,cls);
 b.type='button';
 b.onclick=()=>{stop();fn();render(true);};return b;
}
function stop(){playing=false;clearTimeout(timer);}
function reset(){stage=0;role=0;}
function next(){
 if(role!==stageRoles[stage])role=stageRoles[stage];
 else if(stage<6){stage++;role=stageRoles[stage];}
 else reset();
}
function schedule(){
 clearTimeout(timer);
 if(playing&&stage<6)timer=setTimeout(()=>{next();render();schedule();},3600);
 else stop();
}
const play=root.querySelector('[data-play]');
const rewind=root.querySelector('[data-reset]');
play.onclick=()=>{
 if(playing)stop();
 else{if(stage===6)reset();role=stageRoles[stage];playing=true;schedule();}
 render();
};
rewind.onclick=()=>{stop();reset();render();};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){stop();render();}});
function render(focus=false){
 if(stage===6)stop();
 const x=scenarios[pick],old=document.activeElement;
 play.textContent=playing?t('Ⅱ  Pause','Ⅱ  إيقاف مؤقت'):t('▶  Play demo','▶  تشغيل العرض');
 play.setAttribute('aria-pressed',String(playing));
 tabs.replaceChildren();panel.replaceChildren();controls.replaceChildren();
 roles.forEach((name,i)=>{
  const b=button(tabs,name,()=>role=i,'tab');b.setAttribute('aria-pressed',String(role===i));
 });
 const top=el(panel,'div',undefined,'su-between');
 el(top,'bdi',stage?id():t('New report','بلاغ جديد'),'ref');
 el(top,'span',states[stage],'state s'+stage);
 const detail=(key,value)=>{const row=el(panel,'div',undefined,'data-line');el(row,'span',key);el(row,'bdi',value);};
 if(role===0){
  if(!stage){
   const row=el(panel,'div',undefined,'picks');
   scenarios.forEach((z,i)=>button(row,z[0],()=>pick=i,'pick').setAttribute('aria-pressed',String(i===pick)));
   el(panel,'h3',x[1]);el(panel,'p',x[2],'excerpt');
   detail(t('Reporter name','اسم المبلّغ'),t('Not provided','غير مذكور'));
  }else{
   el(panel,'h3',t('Track your report','متابعة البلاغ'));
   detail(t('Sample tracking code','كود المتابعة التجريبي'),'TRK-'+(4820+pick));
   if(stage>=3)el(panel,'p',x[3],'bubble');
   if(stage>=4)el(panel,'p',x[4],'bubble mine');
   if(stage<3||stage===6)el(panel,'p',stage===6?t('Review complete. The case has been closed.','اكتملت المراجعة وأُغلق البلاغ.'):t('Use the code to check for updates and reply to questions.','استخدم الكود لمتابعة الحالة والرد على الاستفسارات.'),'excerpt');
  }
 }else if(role===1){
  if(!stage){el(panel,'h3',t('No new report yet','لم يصل بلاغ جديد'));el(panel,'p',t('Submit the example from the reporter view to open this case.','أرسل المثال من شاشة المبلّغ أولًا لفتح الحالة.'));}
  else{
   el(panel,'h3',x[1]);detail(t('Assigned to','المسؤول'),stage>=2?x[5]:t('Unassigned','لم يُسند بعد'));
   if(stage===1){detail(t('Suggested team','الفريق المقترح'),x[5]);el(panel,'p',x[2],'excerpt');}
   if(stage===2||stage===3)el(panel,'p',x[3],'bubble');
   if(stage===2)el(panel,'small',t('Draft question for the reporter','مسودة سؤال للمبلّغ'));
   if(stage>=4)el(panel,'p',x[4],'bubble mine');
   if(stage>=4)el(panel,'p',x[6],'outcome');
   if(stage===5)el(panel,'small',t('Illustrative outcome after a separate review.','نتيجة افتراضية بعد إجراء مراجعة منفصلة.'));
  }
 }else{
  el(panel,'h3',t('Case overview','ملخص الحالات'));
  const stats=el(panel,'div',undefined,'metrics');
  [[t('Open','مفتوحة'),5+Number(stage>0&&stage<6)],[t('Escalated','مُصعّدة'),1+Number(stage===5)],[t('Closed','مغلقة'),12+Number(stage===6)]].forEach(([k,n])=>{
   const card=el(stats,'div');el(card,'strong',n);el(card,'small',k);
  });
  const done=12+Number(stage===6),total=17+Number(stage>0);
  detail(t('Closed cases','الحالات المغلقة'),done+' / '+total);
  const meter=el(panel,'progress');meter.max=total;meter.value=done;meter.setAttribute('aria-label',t('Closed cases','الحالات المغلقة'));
  el(panel,'small',t('Fictional figures. Escalated cases are included in open cases.','أرقام افتراضية. الحالات المُصعّدة ضمن الحالات المفتوحة.'));
 }
 const info=el(controls,'div',undefined,'steps');el(info,'span',t('Step ','خطوة ')+(stage+1)+' / 7');
 const dots=el(info,'div');for(let i=0;i<7;i++)el(dots,'i',undefined,i<=stage?'on':'');
 const go=role!==stageRoles[stage]?t('Go to ','انتقل إلى ')+roles[stageRoles[stage]]:stage===6?t('Try again','تجربة جديدة'):steps[stage];
 button(controls,go,next,'go');
 root.querySelector('[data-announcement]').textContent=roles[role]+' · '+states[stage]+' · '+go;
 if(focus&&old){
  const zone=old.classList.contains('tab')?tabs.querySelector('[aria-pressed=true]'):old.classList.contains('pick')?panel.querySelector('[aria-pressed=true]'):controls.querySelector('button');
  zone?.focus({preventScroll:true});
 }
}
render();
})();
