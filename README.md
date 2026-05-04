/* ===== RESET & BASE ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:        #080B0F;
  --surface:   #0E1318;
  --surface2:  #141B22;
  --border:    rgba(255,255,255,0.07);
  --border2:   rgba(255,255,255,0.13);
  --accent:    #0FF4C6;
  --accent2:   #7B61FF;
  --red:       #FF5F5F;
  --amber:     #FFB830;
  --text:      #E8EDF2;
  --muted:     #5A6B7A;
  --muted2:    #8A9BAA;
  --font-head: 'Syne', sans-serif;
  --font-body: 'Instrument Sans', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;
}

/* ===== SCAN LINE EFFECT ===== */
.scan-line {
  position: fixed; top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  animation: scan 4s ease-in-out infinite;
  z-index: 100; pointer-events: none; opacity: 0.6;
}
@keyframes scan { 0%,100%{ transform: translateY(-2px); opacity:0 } 50%{ transform: translateY(100vh); opacity:0.6 } }

/* ===== HEADER ===== */
header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.25rem 2.5rem;
  border-bottom: 1px solid var(--border);
  position: sticky; top: 0; z-index: 50;
  background: rgba(8,11,15,0.9);
  backdrop-filter: blur(12px);
}
.logo { display: flex; align-items: center; gap: 10px; }
.logo-text { font-family: var(--font-head); font-size: 18px; font-weight: 700; letter-spacing: 0.04em; }
.header-badge {
  font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em;
  color: var(--accent); border: 1px solid rgba(15,244,198,0.25);
  padding: 4px 10px; border-radius: 20px;
  background: rgba(15,244,198,0.05);
}

/* ===== MAIN ===== */
main { max-width: 860px; margin: 0 auto; padding: 3rem 2rem 5rem; }

/* ===== HERO ===== */
.hero { text-align: center; margin-bottom: 3.5rem; }
.hero-tag {
  display: inline-block;
  font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.15em;
  color: var(--muted2); text-transform: uppercase;
  margin-bottom: 1.25rem;
}
h1 {
  font-family: var(--font-head); font-size: clamp(38px, 7vw, 72px);
  font-weight: 800; line-height: 1.05; letter-spacing: -0.03em;
  margin-bottom: 1.25rem;
}
h1 em {
  font-style: normal;
  background: linear-gradient(135deg, var(--accent), #7B61FF);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-sub {
  font-size: 16px; color: var(--muted2); line-height: 1.65;
  max-width: 540px; margin: 0 auto;
}

/* ===== UPLOAD ===== */
.upload-section { margin-bottom: 2rem; }

.upload-zone {
  border: 1.5px dashed var(--border2); border-radius: 18px;
  background: var(--surface); min-height: 260px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: border-color 0.25s, background 0.25s;
  position: relative; overflow: hidden; margin-bottom: 1.25rem;
}
.upload-zone:hover, .upload-zone.drag-over {
  border-color: var(--accent); background: rgba(15,244,198,0.03);
}
.upload-zone.has-image { cursor: default; min-height: auto; }

.upload-idle { text-align: center; padding: 2.5rem; }
.upload-icon-wrap { color: var(--muted); margin-bottom: 1.25rem; }
.upload-primary { font-size: 17px; font-weight: 500; margin-bottom: 0.35rem; }
.upload-secondary { font-size: 14px; color: var(--muted2); margin-bottom: 0.75rem; }
.file-label { color: var(--accent); cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
.upload-formats { font-family: var(--font-mono); font-size: 11px; color: var(--muted); letter-spacing: 0.08em; }

.upload-preview { width: 100%; padding: 1.25rem; display: flex; flex-direction: column; align-items: center; gap: 1rem; }
.preview-container { position: relative; width: 100%; max-height: 440px; display: flex; justify-content: center; }
.preview-container img { max-width: 100%; max-height: 440px; object-fit: contain; border-radius: 10px; display: block; }
#overlayCanvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; border-radius: 10px; }

/* ===== BUTTONS ===== */
.action-row { display: flex; justify-content: center; gap: 1rem; margin-bottom: 1rem; }

.btn-analyze {
  display: flex; align-items: center; gap: 10px;
  padding: 0.9rem 2.5rem; border-radius: 12px; border: none;
  background: linear-gradient(135deg, #0FF4C6 0%, #7B61FF 100%);
  color: #080B0F; font-family: var(--font-head); font-size: 16px; font-weight: 700;
  cursor: pointer; transition: opacity 0.2s, transform 0.15s;
  letter-spacing: 0.02em;
}
.btn-analyze:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
.btn-analyze:active:not(:disabled) { transform: scale(0.98); }
.btn-analyze:disabled { opacity: 0.3; cursor: not-allowed; }
.btn-icon { font-size: 18px; }

.btn-ghost {
  background: transparent; border: 1px solid var(--border2); color: var(--muted2);
  padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-family: var(--font-body);
  font-size: 13px; transition: border-color 0.2s, color 0.2s;
}
.btn-ghost:hover { border-color: var(--red); color: var(--red); }
.btn-sm { padding: 0.35rem 0.85rem; font-size: 12px; }

/* ===== STATUS ===== */
.status-strip {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  font-family: var(--font-mono); font-size: 12px; color: var(--muted);
  padding: 0.6rem; letter-spacing: 0.04em;
}
.status-dot {
  width: 7px; height: 7px; border-radius: 50%; background: var(--muted); flex-shrink: 0;
}
.status-dot.loading { background: var(--accent); animation: blink 0.8s infinite; }
.status-dot.ok { background: var(--accent); }
.status-dot.error { background: var(--red); }
@keyframes blink { 0%,100%{opacity:1}50%{opacity:0.2} }

/* ===== RESULTS ===== */
.results-section { animation: fadeUp 0.4s ease both; }
@keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }

.results-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;
}
.results-header h2 { font-family: var(--font-head); font-size: 24px; font-weight: 700; }

.result-pills { display: flex; gap: 8px; flex-wrap: wrap; }
.pill {
  font-family: var(--font-mono); font-size: 11px; padding: 4px 12px; border-radius: 20px;
  border: 1px solid; letter-spacing: 0.06em;
}
.pill-watermark { color: var(--accent); border-color: rgba(15,244,198,0.35); background: rgba(15,244,198,0.08); }
.pill-logo { color: var(--accent2); border-color: rgba(123,97,255,0.35); background: rgba(123,97,255,0.08); }
.pill-clean { color: #4CAF8A; border-color: rgba(76,175,138,0.35); background: rgba(76,175,138,0.08); }

.verdict-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px; margin-bottom: 2rem;
}
.verdict-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
  padding: 1.1rem 1.25rem; text-align: center;
}
.verdict-val {
  font-family: var(--font-mono); font-size: 28px; font-weight: 700;
  margin-bottom: 4px; line-height: 1;
}
.verdict-lbl { font-size: 11px; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; }

.detections-label {
  font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em;
  color: var(--muted); text-transform: uppercase; margin-bottom: 0.85rem;
}
.detections-list { display: grid; gap: 10px; margin-bottom: 2rem; }

.det-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
  padding: 1.1rem 1.25rem; display: grid;
  grid-template-columns: 44px 1fr auto; align-items: center; gap: 1rem;
  transition: border-color 0.2s;
}
.det-card:hover { border-color: var(--border2); }
.det-card.type-watermark { border-left: 2px solid var(--accent); }
.det-card.type-logo { border-left: 2px solid var(--accent2); }
.det-card.type-none { border-left: 2px solid #4CAF8A; }
.det-card.type-copyright_mark { border-left: 2px solid var(--amber); }
.det-card.type-text_watermark { border-left: 2px solid #5EC8E5; }

.det-icon-wrap {
  width: 44px; height: 44px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; font-size: 22px;
  flex-shrink: 0;
}
.type-watermark .det-icon-wrap { background: rgba(15,244,198,0.1); }
.type-logo .det-icon-wrap { background: rgba(123,97,255,0.12); }
.type-none .det-icon-wrap { background: rgba(76,175,138,0.1); }
.type-copyright_mark .det-icon-wrap { background: rgba(255,184,48,0.1); }
.type-text_watermark .det-icon-wrap { background: rgba(94,200,229,0.1); }

.det-body { min-width: 0; }
.det-type-label { font-family: var(--font-mono); font-size: 10px; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 3px; }
.det-name { font-size: 16px; font-weight: 600; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.det-desc { font-size: 13px; color: var(--muted2); line-height: 1.45; }
.det-location { display: inline-flex; align-items: center; gap: 4px; font-family: var(--font-mono); font-size: 10px; color: var(--muted); margin-top: 5px; }

.det-score { text-align: right; flex-shrink: 0; min-width: 64px; }
.score-val { font-family: var(--font-mono); font-size: 24px; font-weight: 700; line-height: 1; margin-bottom: 3px; }
.score-label { font-size: 10px; color: var(--muted); letter-spacing: 0.08em; text-transform: uppercase; }
.score-bar { width: 64px; height: 3px; background: var(--surface2); border-radius: 2px; margin-top: 6px; overflow: hidden; }
.score-fill { height: 100%; border-radius: 2px; transition: width 0.7s cubic-bezier(0.4,0,0.2,1); }
.type-watermark .score-fill { background: var(--accent); }
.type-logo .score-fill { background: var(--accent2); }
.type-none .score-fill { background: #4CAF8A; }
.type-copyright_mark .score-fill { background: var(--amber); }
.type-text_watermark .score-fill { background: #5EC8E5; }

/* ===== ANALYSIS PANEL ===== */
.analysis-panel {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 16px; padding: 1.5rem; margin-bottom: 2rem;
}
.panel-header {
  display: flex; align-items: center; gap: 10px;
  font-family: var(--font-head); font-size: 15px; font-weight: 600;
  margin-bottom: 1rem; color: var(--muted2);
}
.panel-icon { color: var(--accent2); font-size: 16px; }
.analysis-body { font-size: 14px; line-height: 1.75; color: var(--muted2); margin-bottom: 1.25rem; }

.tag-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
.tag {
  font-family: var(--font-mono); font-size: 11px; padding: 5px 12px;
  border: 1px solid var(--border2); border-radius: 6px;
  color: var(--muted); letter-spacing: 0.04em; background: var(--surface2);
}
.tag:nth-child(3n+1) { border-color: rgba(15,244,198,0.2); color: rgba(15,244,198,0.7); }
.tag:nth-child(3n+2) { border-color: rgba(123,97,255,0.2); color: rgba(123,97,255,0.7); }

/* ===== FOOTER ===== */
footer {
  border-top: 1px solid var(--border); padding: 1.5rem 2.5rem;
  text-align: center;
}
.footer-inner { font-size: 13px; color: var(--muted); display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px; }
.footer-sep { opacity: 0.3; }
footer a { color: var(--accent); text-decoration: none; }
footer a:hover { text-decoration: underline; }

/* ===== RESPONSIVE ===== */
@media (max-width: 600px) {
  header { padding: 1rem 1.25rem; }
  main { padding: 2rem 1.25rem 4rem; }
  h1 { font-size: 38px; }
  .det-card { grid-template-columns: 40px 1fr auto; gap: 0.75rem; }
}
