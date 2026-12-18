const $ = id => document.getElementById(id);
const KEY = 'nuestroAlbumUrl';
let installPrompt = null;
let currentUrl = '';

function validUrl(value) {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.hostname !== 'script.google.com' ||
        !/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname)) return '';
    return url.origin + url.pathname;
  } catch (_) { return ''; }
}
function readUrl() {
  try { return validUrl(localStorage.getItem(KEY) || ''); } catch (_) { return ''; }
}
function showAlbum(url) {
  currentUrl = url;
  $('albumFrame').src = url;
  $('openDirect').href = url;
  $('openDirect').hidden = false;
  $('setup').hidden = true;
  $('viewer').hidden = false;
  $('error').textContent = '';
}
function showSetup() {
  $('albumUrl').value = currentUrl;
  $('setup').hidden = false;
  $('viewer').hidden = true;
  $('cancel').hidden = !currentUrl;
  $('error').textContent = '';
}
$('connectForm').addEventListener('submit', event => {
  event.preventDefault();
  const url = validUrl($('albumUrl').value);
  if (!url) { $('error').textContent = 'Pega una URL válida de script.google.com que termine en /exec.'; return; }
  try { localStorage.setItem(KEY, url); } catch (_) { $('error').textContent = 'No se pudo guardar el enlace en este dispositivo.'; return; }
  showAlbum(url);
});
$('settings').addEventListener('click', showSetup);
$('cancel').addEventListener('click', () => { if (currentUrl) showAlbum(currentUrl); });
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault(); installPrompt = event; $('install').hidden = false;
});
$('install').addEventListener('click', async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null; $('install').hidden = true;
});
window.addEventListener('appinstalled', () => { installPrompt = null; $('install').hidden = true; });
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
}
const saved = readUrl();
if (saved) showAlbum(saved); else showSetup();
