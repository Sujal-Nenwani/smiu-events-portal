// Validation for all forms (register, contact, event modal, society modal)
const rules = {
  roll: [/^[A-Za-z]{2,4}-\d{2}[A-Za-z]-\d{3}$/, 'Use format like BSE-24S-002.'],
  phone: [/^(03\d{2}-?\d{7}|\+92-?3\d{2}-?\d{7})$/, 'Enter a valid number like 0300-1234567.'],
  email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.']
};
function checkField(f) {
  let msg = '';
  const v = f.value.trim();
  if (f.type === 'checkbox') { if (f.required && !f.checked) msg = 'This is required.'; }
  else if (f.required && !v) msg = 'This field is required.';
  else if (f.minLength > 0 && v && v.length < f.minLength) msg = 'Enter at least ' + f.minLength + ' characters.';
  else if (v && f.type === 'email' && !rules.email[0].test(v)) msg = rules.email[1];
  else if (v && rules[f.dataset.type] && !rules[f.dataset.type][0].test(v)) msg = rules[f.dataset.type][1];
  f.setCustomValidity(msg);
  const fb = f.parentElement.querySelector('.invalid-feedback');
  if (fb && msg) fb.textContent = msg;
  f.classList.toggle('is-invalid', !!msg);
  f.classList.toggle('is-valid', !msg && (v || f.checked));
  return !msg;
}
document.querySelectorAll('form[data-validate]').forEach(form => {
  const fields = form.querySelectorAll('input:not([type=radio]), select, textarea');
  fields.forEach(f => f.addEventListener('blur', () => checkField(f)));
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    let ok = true;
    fields.forEach(f => { if (!checkField(f)) ok = false; });
    const radios = form.querySelectorAll('input[type=radio]');
    if (radios.length) {
      const picked = [...radios].some(r => r.checked);
      form.querySelector('.year-err').textContent = picked ? '' : 'Please select your academic year.';
      if (!picked) ok = false;
    }
    const box = form.querySelector('.form-success');
    box.classList.toggle('d-none', !ok);
    if (ok) {
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      form.reset();
      fields.forEach(f => f.classList.remove('is-valid', 'is-invalid'));
    }
  });
});
