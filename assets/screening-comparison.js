(() => {
  const form = document.getElementById('comparison');
  const arabic = document.documentElement.lang === 'ar';
  const percent = new Intl.NumberFormat(arabic ? 'ar-EG' : 'en', {
    style: 'percent',
    maximumFractionDigits: 2
  });

  function calculate() {
    const { positive, negative } = form.elements;
    const matches = positive.valueAsNumber;
    const unrelated = negative.valueAsNumber;

    for (const tool of ['a', 'b']) {
      const hits = form.elements[tool + 'Hits'];
      const alerts = form.elements[tool + 'Alerts'];
      const result = form.elements[tool + 'Result'];
      const invalid = [positive, negative, hits, alerts].some(input => !input.validity.valid);
      if (invalid || hits.valueAsNumber > matches || alerts.valueAsNumber > unrelated) {
        result.value = arabic
          ? 'راجع الأعداد. أدخل أعدادًا صحيحة وحجمًا موجبًا لكل مجموعة، وتأكد أن النتائج لا تتجاوز حجم المجموعة.'
          : 'Use whole numbers and positive sample sizes. Counts must fit their respective groups.';
        continue;
      }
      const recall = percent.format(hits.valueAsNumber / matches);
      const missed = (matches - hits.valueAsNumber).toLocaleString(arabic ? 'ar-EG' : 'en');
      const falseRate = percent.format(alerts.valueAsNumber / unrelated);
      result.value = arabic
        ? `الاكتشاف ${recall} · حالات فائتة ${missed} · التنبيهات الخاطئة ${falseRate}`
        : `Recall ${recall} · Missed ${missed} · False positive rate ${falseRate}`;
    }
  }

  form.addEventListener('input', calculate);
  form.addEventListener('reset', () => requestAnimationFrame(calculate));
  form.addEventListener('submit', event => event.preventDefault());
  calculate();
  form.hidden = false;
})();
