(() => {
  const form = document.querySelector('#meter-coverage form');
  const records = form.elements.records;
  const summary = form.querySelector('output');
  const details = form.querySelector('ul');
  const arabic = document.documentElement.lang === 'ar';
  const percent = new Intl.NumberFormat(arabic ? 'ar-EG' : 'en', {
    style: 'percent', maximumFractionDigits: 1
  });
  const months = Array.from({ length: 12 }, (_, index) => index + 1);

  function analyse(text) {
    const lines = text.trim().split(/\r?\n/);
    const meters = new Map();
    for (const line of lines) {
      if (!line.trim()) continue;
      const [id, ...periods] = line.trim().split(/[\s,،;]+/);
      if (!id || meters.has(id)) {
        throw new Error(arabic
          ? 'استخدم رمزًا مختلفًا لكل عداد واكتب كل عداد في سطر واحد.'
          : 'Use one distinct meter ID per line. Combine records for the same meter.');
      }
      const seen = new Set();
      const repeats = [];
      for (const period of periods) {
        const number = period.replace(/[٠-٩]/g, digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit));
        if (!/^(0?[1-9]|1[0-2])$/.test(number)) {
          throw new Error(arabic
            ? 'أدخل أرقام الشهور من 1 إلى 12 بعد رمز العداد.'
            : 'Use month numbers from 1 to 12 after each meter ID.');
        }
        const month = Number(number);
        if (seen.has(month)) repeats.push(month);
        seen.add(month);
      }
      meters.set(id, { repeats, missing: months.filter(month => !seen.has(month)) });
    }
    return meters;
  }

  function calculate() {
    details.replaceChildren();
    summary.textContent = '';
    if (!records.value.trim()) return;
    let meters;
    try {
      meters = analyse(records.value);
    } catch (error) {
      summary.textContent = error.message;
      return;
    }
    const total = meters.size * 12;
    let missingCount = 0;
    let duplicateCount = 0;
    for (const [id, { missing, repeats }] of meters) {
      if (!missing.length && !repeats.length) continue;
      missingCount += missing.length;
      duplicateCount += repeats.length;
      const item = document.createElement('li');
      const label = document.createElement('bdi');
      label.textContent = id;
      item.append(label);
      if (missing.length) item.append((arabic ? ' · ناقص ' : ' · Missing ') + missing.join(', '));
      if (repeats.length) item.append((arabic ? ' · مكرر ' : ' · Repeated ') + repeats.join(', '));
      details.append(item);
    }
    const covered = total - missingCount;
    const rate = percent.format(covered / total);
    summary.textContent = arabic
      ? 'التغطية ' + rate + ' (' + covered + ' من ' + total + ') · فترات ناقصة ' + missingCount + ' · سجلات مكررة ' + duplicateCount
      : 'Coverage ' + rate + ' (' + covered + ' of ' + total + ') · Missing periods ' + missingCount + ' · Repeated entries ' + duplicateCount;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    calculate();
  });
  form.querySelector('[type="button"]').addEventListener('click', () => {
    records.value = '';
    calculate();
    records.focus();
  });
  records.addEventListener('input', () => {
    summary.textContent = '';
    details.replaceChildren();
  });
  form.addEventListener('reset', () => requestAnimationFrame(calculate));
  form.hidden = false;
  calculate();
})();
