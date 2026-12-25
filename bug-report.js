// Snake 3D ladybug bug reporting, same pattern as Puppygirl vs Jelenie.
// Press B or tap the ladybug. Reports go to the DAO bug inbox on GitHub,
// with copy and share fallbacks for players without an account.
const DAO_BUGS = 'https://github.com/antlerpaw/bug-reports/issues/new/choose';
const errors = [];
addEventListener('error', e => {
  errors.push(`${new Date().toISOString()} ${e.message || 'error'} @ ${e.filename || ''}:${e.lineno || ''}`);
  if (errors.length > 10) errors.shift();
});
addEventListener('unhandledrejection', e => {
  errors.push(`${new Date().toISOString()} unhandled: ${e.reason && e.reason.message || e.reason}`);
  if (errors.length > 10) errors.shift();
});

const css = document.createElement('style');
css.textContent = `
#bugbtn{position:fixed;left:14px;bottom:14px;z-index:40;width:56px;height:56px;border-radius:50%;
 border:2px solid #fff;background:rgba(10,40,20,.7);font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)}
#bugwrap{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;background:rgba(4,20,10,.65);padding:10px;touch-action:pan-y}
#bugcard{width:min(94vw,480px);max-height:92dvh;overflow-y:auto;touch-action:pan-y;background:#12351f;color:#eaffea;
 border:2px solid #39d353;border-radius:20px;padding:20px;font-family:system-ui,sans-serif}
#bugcard h2{margin:0 0 6px;font-size:24px}#bugcard p{font-size:14px;line-height:1.45;margin:6px 0}
#bugcard textarea,#bugcard input,#bugcard select{width:100%;padding:10px;border:2px solid #39d353;border-radius:12px;
 font:inherit;font-size:15px;margin:6px 0;background:#0b2a16;color:#eaffea}
.bugrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.bugact{flex:1;min-width:130px;cursor:pointer;border:0;border-radius:999px;padding:12px 14px;font-weight:800;font-size:15px;
 color:#3a2a00;background:#ffd23f}
.bugact.alt{background:#1d5c33;color:#eaffea}
#bugstatus{font-size:13px;min-height:18px;font-weight:700}
@media (max-width:640px){#bugbtn{left:10px;bottom:104px;width:48px;height:48px;font-size:22px}
#bugcard{padding:16px}}`;
document.head.appendChild(css);

const btn = document.createElement('button');
btn.id = 'bugbtn';
btn.textContent = '🐞';
btn.title = 'Report a bug (B)';
btn.setAttribute('aria-label', 'Report a bug');
document.body.appendChild(btn);

const wrap = document.createElement('div');
wrap.id = 'bugwrap';
wrap.innerHTML = `<div id="bugcard" role="dialog" aria-label="Report a bug">
<h2>🐞 Report a bug</h2>
<p>Tell the DAO what happened. We attach the mode, score, browser and recent
errors automatically. Send it to the bug inbox, or copy and share it anywhere.</p>
<select id="bugcat">
<option>Game does not start or screen is blank</option>
<option>Controls or touch problem</option>
<option>Mode behaves wrong</option>
<option>Visual glitch</option>
<option>Sound problem</option>
<option>Other</option>
</select>
<textarea id="bugtext" rows="4" placeholder="What happened? What did you expect instead?"></textarea>
<input id="bugcontact" type="text" placeholder="Contact (optional, only if you want a reply)">
<div class="bugrow">
<button class="bugact" id="bugsend">🐞 Send to DAO bugs</button>
<button class="bugact alt" id="bugcopy">📋 Copy report</button>
</div>
<div class="bugrow">
<button class="bugact alt" id="bugshare">↗ Share report</button>
<button class="bugact alt" id="bugclose">Close</button>
</div>
<p id="bugstatus"></p></div>`;
document.body.appendChild(wrap);

const $ = id => document.getElementById(id);
function reportText() {
  const q = new URLSearchParams(location.search);
  const pill = id => ($(id) ? $(id).textContent.trim() : '');
  return [
    'Snake 3D bug report',
    `category: ${$('bugcat').value}`,
    `what happened: ${$('bugtext').value.trim() || '(not described)'}`,
    `contact: ${$('bugcontact').value.trim() || '(none)'}`,
    `mode: ${q.get('mode') || (q.get('daily') ? 'daily challenge' : 'classic')}`,
    `url: ${location.href}`,
    `hud: ${pill('score')} ${pill('len')} ${pill('modepill')} ${pill('bestpill')}`,
    `screen: ${innerWidth}x${innerHeight} dpr ${devicePixelRatio}`,
    `browser: ${navigator.userAgent}`,
    `time: ${new Date().toISOString()}`,
    errors.length ? `recent errors:\n${errors.join('\n')}` : 'recent errors: none captured',
  ].join('\n');
}
function status(msg) { $('bugstatus').textContent = msg; }
function open() { wrap.style.display = 'flex'; $('bugtext').focus(); }
function close() { wrap.style.display = 'none'; }
btn.onclick = open;
$('bugclose').onclick = close;
wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
addEventListener('keydown', e => {
  const tag = (e.target && e.target.tagName) || '';
  if (e.code === 'KeyB' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
    wrap.style.display === 'flex' ? close() : open();
  }
  if (e.code === 'Escape' && wrap.style.display === 'flex') close();
});
$('bugsend').onclick = () => {
  const title = encodeURIComponent(`[snake bug] ${$('bugcat').value}`);
  const body = encodeURIComponent(reportText());
  window.open(`${DAO_BUGS}?title=${title}&body=${body}`, '_blank', 'noopener');
  status('Opened the DAO bug inbox in a new tab. Thanks for reporting. 🐞');
};
$('bugcopy').onclick = async () => {
  try { await navigator.clipboard.writeText(reportText()); status('Report copied. Paste it anywhere. 📋'); }
  catch { status('Copy failed in this browser. Use share instead.'); }
};
$('bugshare').onclick = async () => {
  const text = reportText();
  if (navigator.share) {
    try { await navigator.share({ title: 'Snake 3D bug', text }); status('Shared. Thanks. 🐞'); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(text); status('No share sheet here, report copied instead. 📋'); }
  catch { status('Share and copy both failed in this browser.'); }
};
