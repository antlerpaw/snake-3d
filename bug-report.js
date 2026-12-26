// Snake 3D one-tap bug reporting, no GitHub account needed.
// Same pattern as Puppygirl vs Jelenie by debil, Antler & Paw Labs.
// Press B or tap the ladybug. The game itself sends the report and a
// screenshot to the herd inbox via the FormSubmit relay (hash alias,
// not a naked email). No account for players, no mail app, no GitHub.
// The DAO bug inbox on GitHub stays as a fallback link only.
const REPORT_ENDPOINT = 'https://formsubmit.co/ajax/2b2493a8fb81d6002ca3ab41e193b017';
const DAO_BUGS = 'https://github.com/antlerpaw/bug-reports/issues/new/choose';
const errors = [];
addEventListener('error', e => {
  errors.push(`${new Date().toISOString()} ${e.message || 'error'} @ ${e.filename || ''}:${e.lineno || ''}`);
  if (errors.length > 10) errors.shift();
});
document.querySelector('canvas')?.addEventListener('webglcontextlost', () => {
  errors.push(`${new Date().toISOString()} webglcontextlost`);
  if (errors.length > 10) errors.shift();
});
addEventListener('unhandledrejection', e => {
  errors.push(`${new Date().toISOString()} unhandled: ${e.reason && e.reason.message || e.reason}`);
  if (errors.length > 10) errors.shift();
});

const css = document.createElement('style');
css.textContent = `
/* Material 3 Expressive FAB: primary-container tonal container, 56dp,
   expressive 16px radius morphing on press, elevation, state layers. */
#bugbtn{position:fixed;left:calc(16px + env(safe-area-inset-left));bottom:calc(16px + env(safe-area-inset-bottom));z-index:40;
 width:56px;height:56px;min-height:56px;border:0;border-radius:16px;padding:0;display:grid;place-items:center;
 background:var(--md-sys-color-primary-container,#EADDFF);color:var(--md-sys-color-on-primary-container,#21005D);
 cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.3),0 6px 16px rgba(0,0,0,.22);
 transition:border-radius .25s cubic-bezier(.2,0,0,1),background .18s,box-shadow .18s,transform .18s}
#bugbtn svg{width:30px;height:30px;display:block;pointer-events:none}
#bugbtn:hover{background:color-mix(in srgb,var(--md-sys-color-on-primary-container,#21005D) 8%,var(--md-sys-color-primary-container,#EADDFF));
 box-shadow:0 2px 6px rgba(0,0,0,.3),0 10px 22px rgba(0,0,0,.25);border-radius:20px}
#bugbtn:active{background:color-mix(in srgb,var(--md-sys-color-on-primary-container,#21005D) 12%,var(--md-sys-color-primary-container,#EADDFF));
 border-radius:28px;transform:scale(.96)}
#bugbtn:focus-visible{outline:3px solid var(--md-sys-color-primary,#6750A4);outline-offset:3px}
#bugbtn::after{content:attr(data-label);position:absolute;left:calc(100% + 10px);bottom:50%;transform:translateY(50%) scale(.92);
 background:var(--md-sys-color-inverse-surface,#322F35);color:var(--md-sys-color-inverse-on-surface,#F5EFF7);
 font:600 12px Roboto,system-ui,sans-serif;padding:6px 10px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;
 transition:opacity .18s,transform .18s}
#bugbtn:hover::after,#bugbtn:focus-visible::after{opacity:1;transform:translateY(50%) scale(1)}
#bugwrap{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;
 background:color-mix(in srgb,var(--md-sys-color-scrim,#000) 38%,transparent);padding:16px;touch-action:pan-y}
#bugcard{width:min(94vw,480px);max-height:92dvh;overflow-y:auto;touch-action:pan-y;
 background:var(--md-sys-color-surface-container-high,#ECE6F0);color:var(--md-sys-color-on-surface,#1D1B20);
 border:1px solid var(--md-sys-color-outline-variant,#CAC4D0);border-radius:28px;padding:24px;
 font-family:Roboto,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.28)}
#bugcard h2{margin:0 0 6px;font-size:24px}#bugcard p{font-size:14px;line-height:1.45;margin:6px 0;
 color:var(--md-sys-color-on-surface-variant,#49454F)}
#bugcard textarea,#bugcard input,#bugcard select{width:100%;padding:14px;border:1px solid var(--md-sys-color-outline,#79747E);
 border-radius:12px;font:inherit;font-size:15px;margin:6px 0;min-height:48px;
 background:var(--md-sys-color-surface-container-highest,#E6E0E9);color:var(--md-sys-color-on-surface,#1D1B20);box-sizing:border-box}
#bugcard textarea:focus,#bugcard input:focus,#bugcard select:focus{outline:2px solid var(--md-sys-color-primary,#6750A4);border-color:var(--md-sys-color-primary,#6750A4)}
.bugrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.bugact{flex:1;min-width:130px;min-height:48px;cursor:pointer;border:0;border-radius:999px;padding:12px 14px;font-weight:700;font-size:15px;
 color:var(--md-sys-color-on-primary,#fff);background:var(--md-sys-color-primary,#6750A4)}
.bugact.alt{background:var(--md-sys-color-secondary-container,#E8DEF8);color:var(--md-sys-color-on-secondary-container,#1D192B)}
.bugact:hover{filter:brightness(1.06)}.bugact:active{border-radius:16px}
.bugact:disabled{opacity:.38;cursor:wait}
#bugstatus{font-size:13px;min-height:18px;font-weight:700;color:var(--md-sys-color-on-surface,#1D1B20)}
#bugshot{width:100%;border:1px solid var(--md-sys-color-outline-variant,#CAC4D0);border-radius:16px;margin:6px 0;display:none;min-height:80px;
 background:var(--md-sys-color-surface-container,#F3EDF7)}
#bugcard a{color:var(--md-sys-color-primary,#6750A4);font-weight:700}
@media (max-width:640px){#bugcard{padding:20px}}`;
document.head.appendChild(css);

const btn = document.createElement('button');
btn.id = 'bugbtn';
btn.dataset.label = 'Report a bug';
// Hand drawn ladybug in code, no emoji, no AI graphics: red shell from the
// error role family, dark head and spots, antennae, wing split line.
btn.innerHTML = '<svg viewBox="0 0 48 48" role="img" aria-hidden="true">'
 + '<path d="M17 10 Q12 3 7 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'
 + '<path d="M31 10 Q36 3 41 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'
 + '<circle cx="7" cy="4" r="2.6" fill="currentColor"/><circle cx="41" cy="4" r="2.6" fill="currentColor"/>'
 + '<path d="M9 24 Q2 26 3 32 M39 24 Q46 26 45 32 M11 36 Q5 40 7 44 M37 36 Q43 40 41 44" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'
 + '<ellipse cx="24" cy="27" rx="16" ry="17" fill="var(--md-sys-color-error,#BA1A1A)"/>'
 + '<path d="M24 12 L24 44" stroke="var(--md-sys-color-on-error-container,#410002)" stroke-width="2.4"/>'
 + '<path d="M13 15 Q24 7 35 15 Q33 22 24 22 Q15 22 13 15Z" fill="var(--md-sys-color-on-error-container,#410002)"/>'
 + '<circle cx="19" cy="17" r="2.2" fill="#fff"/><circle cx="29" cy="17" r="2.2" fill="#fff"/>'
 + '<circle cx="16" cy="28" r="3.2" fill="var(--md-sys-color-on-error-container,#410002)"/>'
 + '<circle cx="32" cy="28" r="3.2" fill="var(--md-sys-color-on-error-container,#410002)"/>'
 + '<circle cx="19" cy="37" r="2.6" fill="var(--md-sys-color-on-error-container,#410002)"/>'
 + '<circle cx="30" cy="38" r="2.4" fill="var(--md-sys-color-on-error-container,#410002)"/></svg>';
btn.title = 'Report a bug (B), no account needed';
btn.setAttribute('aria-label', 'Report a bug');
document.body.appendChild(btn);

const wrap = document.createElement('div');
wrap.id = 'bugwrap';
wrap.innerHTML = `<div id="bugcard" role="dialog" aria-label="Report a bug">
<h2>🐞 Report a bug</h2>
<p>No account, no GitHub. Tell the DAO what happened and tap Send, the game
sends it for you with a screenshot plus the mode, score, browser and recent
errors attached automatically.</p>
<img id="bugshot" alt="Screenshot of the game when you tapped report">
<select id="bugcat">
<option value="blank">Game does not start or screen is blank</option>
<option value="controls">Controls or touch problem</option>
<option value="mode">Mode behaves wrong</option>
<option value="visual">Visual glitch</option>
<option value="sound">Sound problem</option>
<option value="other">Other</option>
</select>
<textarea id="bugtext" rows="4" placeholder="What happened? What did you expect instead?"></textarea>
<div>Anonymous report. No name or email needed.</div>
<div class="bugrow">
<button class="bugact" id="bugsend">✉️ Send report</button>
<button class="bugact alt" id="bugcopy">📋 Copy report</button>
</div>
<div class="bugrow">
<button class="bugact alt" id="bugshare">↗ Share + screenshot</button>
<button class="bugact alt" id="bugdl">⬇ Screenshot</button>
</div>
<div class="bugrow">
<button class="bugact alt" id="bugcopyimg">🖼 Copy screenshot</button>
<button class="bugact alt" id="bugclose">Close</button>
</div>
<p><a href="${DAO_BUGS}" target="_blank" rel="noopener" >Prefer GitHub? Open the DAO bug inbox instead</a></p>
<p id="bugstatus"></p></div>`;
document.body.appendChild(wrap);

const $ = id => document.getElementById(id);
const hud = id => ($(id) ? $(id).textContent.trim() : '');

// Screenshot of the current game state, captured the moment report is tapped
// (before the modal covers the arena), with HUD state stamped on top.
// The renderer keeps its drawing buffer, so the capture is not black.
let shotBlob = null, shotName = 'snake-bug.png';
function captureShot() {
  shotBlob = null;
  const img = $('bugshot');
  img.style.display = 'none';
  img.removeAttribute('src');
  const src = document.querySelector('#game canvas') || document.querySelector('canvas');
  if (!src) return;
  try {
    const scale = Math.min(1, 1280 / src.width);
    const c = document.createElement('canvas');
    c.width = Math.round(src.width * scale); c.height = Math.round(src.height * scale);
    const x = c.getContext('2d');
    x.drawImage(src, 0, 0, c.width, c.height);
    const q = new URLSearchParams(location.search);
    const stamp = `snake bug mode=${q.get('mode') || (q.get('daily') ? 'daily' : 'classic')} ${hud('score')} ${hud('len')} ${new Date().toISOString()}`;
    x.font = `700 ${Math.max(13, c.width / 55)}px system-ui, sans-serif`;
    const w = x.measureText(stamp).width + 20;
    x.fillStyle = 'rgba(4,20,10,.72)'; x.fillRect(8, 8, w, 34);
    x.fillStyle = '#fff'; x.fillText(stamp, 18, 31);
    shotName = `snake-bug-${q.get('mode') || 'classic'}-${Date.now()}.png`;
    c.toBlob(b => {
      shotBlob = b;
      if (b) { img.src = URL.createObjectURL(b); img.style.display = 'block'; }
    }, 'image/png');
  } catch { /* screenshot is best-effort, report still works without it */ }
}
function downloadShot() {
  if (!shotBlob) return false;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(shotBlob); a.download = shotName; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return true;
}
function buildReport() {
  const q = new URLSearchParams(location.search);
  return [
    'Snake 3D bug report',
    `category: ${$('bugcat').value}`,
    `what happened: ${$('bugtext').value.trim() || '(not described)'}`,
    'contact: anonymous, not collected',
    `mode: ${q.get('mode') || (q.get('daily') ? 'daily challenge' : 'classic')}`,
    `url: ${location.href}`,
    `hud: ${hud('score')} ${hud('len')} ${hud('modepill')} ${hud('bestpill')}`,
    `screen: ${innerWidth}x${innerHeight} dpr ${devicePixelRatio}`,
    `browser: ${navigator.userAgent}`,
    `time: ${new Date().toISOString()}`,
    `recent errors: ${errors.length ? '\n' + errors.join('\n') : 'none captured'}`,
    `screenshot: ${shotBlob ? shotName + ' (attached / downloaded with this report)' : 'capture failed'}`,
  ].join('\n');
}
function status(msg) { $('bugstatus').textContent = msg; }
function open() { captureShot(); wrap.style.display = 'flex'; $('bugtext').focus(); }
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
$('bugsend').onclick = async () => {
  const sendBtn = $('bugsend');
  sendBtn.disabled = true; status('Sending report to the DAO… 🐍');
  try {
    const fd = new FormData();
    fd.append('_subject', `[AntlerPaw bug] snake ${$('bugcat').value} ${new URLSearchParams(location.search).get('mode') || 'classic'}`);
    fd.append('message', buildReport());
    fd.append('_template', 'table');
    fd.append('_cc', 'cwel67@muse.ai,pedalator@muse.ai'); // copies to cwel and pedal Muse Mail, DAO 158, read by bug watch every 15m
    if (shotBlob) fd.append('attachment', shotBlob, shotName);
    const res = await fetch(REPORT_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
    const data = await res.json().catch(() => ({}));
    if (res.ok && String(data.success) === 'true') {
      status('Sent! The DAO has your report and screenshot. Thank you 🐾🐍');
      $('bugtext').value = '';
    } else throw new Error(data.message || res.status);
  } catch (err) {
    status('Sending failed (' + err.message + '). Copy the report or share it instead, the screenshot buttons still work.');
  } finally { sendBtn.disabled = false; }
};
$('bugdl').onclick = () => status(downloadShot() ? `Screenshot saved as ${shotName}. 📸` : 'Screenshot capture failed in this browser.');
$('bugcopyimg').onclick = async () => {
  try {
    if (!shotBlob) throw new Error('no screenshot');
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': shotBlob })]);
    status('Screenshot copied. Paste it into any chat or mail. 🖼');
  } catch { status('Copying images is not allowed here. Use Download or Share instead.'); }
};
$('bugcopy').onclick = async () => {
  try { await navigator.clipboard.writeText(buildReport()); status('Report copied. Paste it anywhere. 📋'); }
  catch { status('Copy failed in this browser. Use Send or Share instead.'); }
};
$('bugshare').onclick = async () => {
  const text = buildReport();
  const file = shotBlob ? new File([shotBlob], shotName, { type: 'image/png' }) : null;
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ title: 'Snake 3D bug', text, files: [file] }); return; } catch {}
  }
  if (navigator.share) { try { await navigator.share({ title: 'Snake 3D bug', text }); downloadShot(); } catch {} }
  else {
    try { await navigator.clipboard.writeText(text); downloadShot(); status('No share sheet here, so we copied the report and downloaded the screenshot. 📋📸'); }
    catch { status('Sharing is not available in this browser.'); }
  }
};
