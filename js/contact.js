const messageForm = document.querySelector('#message-form');
const contactEmail = 'irfanadiprasetyo27@gmail.com';
const fieldRules = [
  {id:'full-name', error:'name-error', validate:value => value.trim().length >= 2, text:'Masukkan nama lengkap, minimal 2 karakter.'},
  {id:'email', error:'email-error', validate:(value, input) => value.trim() !== '' && input.validity.valid, text:'Masukkan alamat email yang valid.'},
  {id:'phone', error:'phone-error', validate:value => !value.trim() || (/^[+\d\s().-]+$/.test(value) && value.replace(/\D/g,'').length >= 8), text:'Masukkan nomor WhatsApp yang valid atau kosongkan kolom ini.'},
  {id:'subject', error:'subject-error', validate:value => Boolean(value), text:'Pilih subjek atau keperluan Anda.'},
  {id:'message', error:'message-error', validate:value => value.trim().length >= 10, text:'Ceritakan kebutuhan Anda, minimal 10 karakter.'}
];
function validateField(rule) {
  const input = document.getElementById(rule.id);
  const valid = rule.validate(input.value, input);
  input.setAttribute('aria-invalid', String(!valid));
  document.getElementById(rule.error).textContent = valid ? '' : rule.text;
  return valid;
}
fieldRules.forEach(rule => {
  const input = document.getElementById(rule.id);
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') validateField(rule);
  });
  input.addEventListener('change', () => {
    if (input.getAttribute('aria-invalid')) validateField(rule);
  });
});
messageForm.addEventListener('submit', event => {
  event.preventDefault();
  const valid = fieldRules.map(validateField).every(Boolean);
  const status = document.querySelector('.form-status');
  if (!valid) {
    status.textContent = 'Periksa kembali kolom yang ditandai sebelum melanjutkan.';
    messageForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  const data = new FormData(messageForm);
  const subject = `${data.get('subject')} — ${String(data.get('name')).trim()}`;
  const body = `Halo, saya ${String(data.get('name')).trim()}.\n\nEmail: ${String(data.get('email')).trim()}\nWhatsApp: ${String(data.get('phone')).trim() || 'Tidak dicantumkan'}\n\n${String(data.get('message')).trim()}`;
  const url = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const fallback = document.querySelector('.email-fallback');
  fallback.href = url;
  fallback.hidden = false;
  status.textContent = 'Pesan siap dibuka di aplikasi email. Tinjau lalu kirim dari aplikasi tersebut. Jika tidak terbuka, gunakan tautan email di bawah.';
  window.location.href = url;
});
