// Compact, editable scenarios. Image numbers correspond to local media assets.
const cases=[
{img:1,key:'factory',name:['التوأم الرقمي','Digital twin'],title:['هل نلحق|بموعد الشحن؟','Will we ship|on time?'],
desc:['شاحنة تنتظر ٩ آلاف عبوة. غيّر سرعة التغليف أو مدّة الوردية.','A truck needs 9,000 bottles. Change packing speed or shift length.'],
controls:[['التغليف في الساعة','Packed per hour',700,1500,50,900],['ساعات الوردية','Hours per shift',6,10,1,8]],preset:['شغّل محطة إضافية','Add a station',1250,8],
offer:['نحاكي تدفّق خط الإنتاج من سجلات المحطات. في هذا المثال يملأ الخط ١٬٢٠٠ عبوة في الساعة والتغليف هو المرحلة التالية. نأخذ طاقة المرحلة الأبطأ ونضربها في ساعات العمل، دون مخزون سابق أو توقفات.','We model production from station logs. The filler delivers 1,200 bottles per hour. The slower of filling and packing sets output over the shift, with no starting inventory or downtime.']},
{
img:9,key:'carbon',name:['البصمة الكربونية','Carbon AI'],title:['أي فرع يستهلك|أكثر من المتوقّع؟','Which branch|uses too much?'],
desc:['شركة تمويل تقارن فواتير يوليو بساعات فتح الفروع. جرّب خفض تشغيل التكييف بعد الإغلاق.','A finance company checks July bills against branch hours. Test reducing after-hours AC use.'],
controls:[['الفرع','Branch',[['الدقي','Dokki'],['طنطا','Tanta'],['المنصورة','Mansoura']],0],['ساعات التكييف المُوفّرة يوميًا','AC cut · hours per day',0,4,.5,1]],
preset:['جرّب مؤقت الإغلاق','Test shutdown timer',null,3],
offer:['يتعلّم انحدار خطي محلي من ٨ قراءات افتراضية لفروع متقاربة المساحة في ظروف صيفية مماثلة. يقارن الفاتورة بساعات الفتح ويكشف الفروق للفحص. الخفض المفترض يساوي ساعات الإيقاف اليومية × ٢٦ يومًا × حمل الفرع (١٨ أو ١٢ أو ١٦ كيلوواط). تحقّق من حمل التكييف خارج الدوام ولا تشمل التبريد الحرج. نحسب أطنان مكافئ CO₂ من الكهرباء المشتراة فقط بضرب ك.و.س في ٠٫٠٠٠٣٧٦٧، وهو معامل تاريخي منشور في تقرير بيت التمويل الكويتي مصر ٢٠٢٤ ص ١٣٤–١٣٥. يلزم اختيار معامل سنة التقرير عند التطبيق.','A local regression fits eight synthetic readings for similar branches in summer using open hours. Check bills against predictions. Modelled savings equal daily timer hours × 26 days × AC load (18, 12 or 16 kW). Verify after-hours load and exclude critical cooling. Purchased electricity only, in tCO₂e, equals kWh × 0.0003767, a historical factor from KFH Egypt’s 2024 report, pp. 134–135. Validate the factor for the reporting year.']},
{img:10,key:'sustainability',name:['الاستدامة','Sustainability'],title:['هل تتطابق أوزان|إيصالات التدوير؟','How much recycling|can we document?'],
desc:['شركة توزيع تراجع كرتون المرتجعات. قارن أذون الميزان بإيصالات التسليم لمتعهد التدوير.','A distributor reconciles returned cartons. Compare weighbridge slips with recycler receipts.'],
controls:[['مركز التوزيع','Depot',[['العبور','Obour'],['أكتوبر','October'],['برج العرب','Borg El Arab']],0],['وزن الإيصالات المطابقة · كجم','Matched receipts · kg',0,6000,100,2400]],
preset:['طابق كل الأذون','Match all slips',null,null],
offer:['يتعلم النموذج من ٨ دفعات افتراضية لتقدير وزن الكرتون حسب عدد المرتجعات. نسبة التوثيق تساوي الوزن المطابق لإيصالات المتعهد ÷ وزن الخروج على الميزان. إذا زاد وزن الإيصالات، نعلّق النسبة لحين فحص التكرار والتواريخ. طابِق رقم الإذن والوزن مع المتعهد، واطلب شهادة المعالجة قبل احتساب إعادة التدوير الفعلية.','A local regression estimates cardboard mass from returned orders using eight synthetic batches. Coverage is matched recycler receipt mass divided by outbound weight. Excess receipts trigger a duplicate and date check. Verify slip IDs and obtain processing certificates before claiming actual recycling.']},
{img:2,key:'invoices',name:['التسرّب المالي','Profit leakage'],title:['أي فاتورة|تستحق المراجعة؟','Which invoice|looks wrong?'],
desc:['شركة تأمين تدفع ٤٨ جنيهًا لتوصيل الوثيقة. راجع فواتير شركة الشحن بعد الخصم.','An insurer pays EGP 48 per delivery. Check courier invoices after discounts.'],
controls:[['الفاتورة','Invoice',['A · 48','B · 52','C · 55'],1],['خصم الوحدة · جنيه','Unit discount · EGP',0,8,1,0]],preset:['طبّق خصم المورد','Apply supplier discount',1,4],
offer:['نطابق السعر الصافي مع العقد. الفواتير أ، ب، ج تخص ١٠٠٠ و٢٥٠٠ و١٨٠٠ وحدة على الترتيب. يساوي الفرق الكمية مضروبة في انحراف السعر الصافي عن ٤٨ جنيهًا. راجع المواصفات والضرائب قبل المطالبة بأي فرق.','A, B and C cover 1,000, 2,500 and 1,800 units. Multiply quantity by the net unit price difference from EGP 48. Verify specifications and taxes before claiming a discrepancy.']},
{img:3,key:'expansion',name:['محاكاة التوسّع','Expansion'],title:['كم فرعًا تسمح|به السيولة؟','How far can|your cash go?'],
desc:['شركة صرافة خصّصت ٧ ملايين جنيه للتجهيز. جرّب عدد الفروع قبل التعاقد.','A currency exchange has EGP 7 million for fit-outs. Test its rollout.'],
controls:[['عدد الفروع','Branches',1,16,1,12],['تكلفة الفرع · ألف جنيه','Setup · EGP thousands',500,1200,50,750]],preset:['ضمن الميزانية','Fit to budget',null,null],
offer:['نقارن تكلفة تأسيس الفروع بالميزانية، ونحسب أكبر عدد صحيح يسمح به المبلغ. لا تشمل المحاكاة الإيجار المستقبلي أو الدخل أو رأس المال العامل.','We compare setup costs to the budget and compute the maximum whole number of branches. Future rent, income and working capital are excluded.']},
{img:4,key:'memory',name:['ذاكرة المؤسسة','Knowledge'],title:['من يملك|الإجابة الموثّقة؟','Can you trace|that answer?'],
desc:['مكتب محاسبة يدرّب فريقًا جديدًا. غيّر السؤال ودور الموظف للوصول إلى الدليل.','An accounting firm trains new staff. Pick a question and role to locate guidance.'],
controls:[['السؤال','Question',[['فاتورة ناقصة','Missing invoice'],['إقفال الشهر','Month-end'],['بدل سفر','Travel rates']],0],['الصلاحية','Role',[['محاسب','Accountant'],['مدير مراجعة','Audit lead']],1]],preset:['جرّب سؤالًا بلا مصدر','Try a missing source',2,0],
offer:['نربط الإجابات بإجراءات موثّقة وبصلاحيات أصحابها. هذا مثال بثلاثة أسئلة وإجابات مكتوبة مسبقًا لتوضيح سلوك البحث عند غياب الدليل أو الصلاحية. لا توجد فيه ملفات حقيقية أو نظام صلاحيات تشغيلي.','Answers are linked to approved sources and access roles. These three scripted questions illustrate missing evidence and restricted access. No private files or live access controls are used.']},
{img:5,key:'venture',name:['تطوير المنتجات','New products'],title:['هل نستورد|التصميم الجديد؟','Import the new|chair design?'],
desc:['معرض أثاث يختبر جدوى الاستيراد. غيّر سعر البيع والطلبات المسبقة.','A furniture retailer tests an import. Change price and preorders.'],
controls:[['سعر البيع · جنيه','Price · EGP',2500,7000,100,4500],['الطلبات المسبقة','Preorders',10,200,10,60]],preset:['جرّب مئة طلب','Test 100 orders',4500,100],
offer:['نطرح من حصيلة البيع تكلفة الوحدات و١٢٠ ألف جنيه تكاليف إطلاق ثابتة. نفترض بيع كل الطلبات. تقدير نقطة التعادل يتطلب هامشًا موجبًا للوحدة.','Subtract EGP 3,000 per chair and EGP 120,000 fixed launch costs from revenue. All preorders are assumed sold. Break-even requires positive unit contribution.']},
{img:6,key:'audit',name:['المراجعة','Audit'],title:['هل يمرّ|أمر الشراء؟','Should this order|be approved?'],
desc:['أحمد أنشأ طلب أجهزة لشركة تأجير تمويلي. من يحق له اعتماده؟','Ahmed raised an equipment request at a leasing firm. Test two approval rules.'],
controls:[['المُعتمد','Approver',[['أحمد','Ahmed'],['منى','Mona'],['المدير','Director']],0],['قيمة الشراء · ألف جنيه','Value · EGP thousands',10,200,10,80]],preset:['افصل الصلاحيات','Separate duties',2,80],
offer:['سياسة خيالية تمنع اعتماد المنشئ لطلبه وتطلب توقيع المدير فوق ٥٠ ألف جنيه. يوضح المثال مسار المراجعة ولا يمنح أي اعتماد فعلي.','This fictional policy prevents self-approval and requires a director above EGP 50,000. The demo only illustrates review routing.']},
{img:7,key:'vision',name:['فحص الجودة','Vision'],title:['أي ثمرة|نُعيد فحصها؟','Which fruit needs|a second look?'],
desc:['سلسلة سوبر ماركت تفحص وارد الفاكهة. قارن تنبيهات الكاميرا بقرار المفتّش.','A supermarket chain checks produce. Compare alerts with inspector labels.'],
controls:[['حدّ التنبيه','Alert threshold',0,100,5,80,'%'],['دفعة الفرز','Batch',['A','B'],0]],preset:['أقل أخطاء في العينة','Fewest sample errors',null,null],
offer:['نقارن ثماني درجات افتراضية لكل دفعة مع حكم مفتش افتراضي. التنبيه يشمل الدرجة المساوية للحد أو الأعلى. عند تساوي الأخطاء نفضّل عددًا أقل من العيوب الفائتة. هذا تقييم عيّنة محدودة، ولا يعكس أداء نموذج منشور.','Eight simulated scores per batch are checked against illustrative labels. Scores at or above the threshold are flagged. Ties favour fewer misses. This sample is not a production accuracy estimate.']},
{img:8,key:'automation',name:['التحوّل الرقمي','Workflows'],title:['ماذا لو اختصرنا|دورة الطلب؟','What if approvals|took minutes?'],
desc:['شركة تأمين تُرقمن طلبات تجديد الوثائق وتُبقي الاستثناءات للمراجعة اليدوية.','An insurer digitises routine renewals and routes exceptions to human review.'],
controls:[['طلبات شهريًا','Monthly requests',100,3000,100,800],['نسبة الاستثناءات','Exceptions',0,100,5,25,'%']],preset:['جرّب شهر الذروة','Simulate peak demand',2400,20],
offer:['زمن الطلب اليدوي ١٥ دقيقة، والرقمي ٣ دقائق. تبقى الاستثناءات يدوية. نقارن ساعات المعالجة قبل الرقمنة وبعدها ولا نفترض خفض عدد العاملين.','Manual handling takes 15 minutes and digital handling 3. Exceptions stay manual. We compare hours before and after digitisation without assuming any headcount reduction.']}
];


// Start with a services business. Put the production line last.
cases.push(cases.shift());
cases.unshift(cases.splice(3,1)[0]);
