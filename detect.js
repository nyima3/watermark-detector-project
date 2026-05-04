<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>WaterDetector Pro</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&family=Instrument+Sans:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="scan-line"></div>

  <header>
    <div class="logo">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#0FF4C6" fill-opacity="0.1" stroke="#0FF4C6" stroke-width="0.5"/>
        <circle cx="16" cy="14" r="6" stroke="#0FF4C6" stroke-width="1.5" fill="none"/>
        <circle cx="16" cy="14" r="2.5" fill="#0FF4C6"/>
        <line x1="20.2" y1="18.2" x2="24" y2="22" stroke="#0FF4C6" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="7" y="24" width="18" height="1.5" rx="0.75" fill="#0FF4C6" fill-opacity="0.4"/>
      </svg>
      <span class="logo-text">WaterDetector Pro</span>
    </div>
    <div class="header-badge">CV Project · 3rd Year</div>
  </header>

  <main>
    <section class="hero">
      <div class="hero-tag">Computer Vision · Deep Detection</div>
      <h1>Detect <em>Watermarks</em><br>& Brand <em>Logos</em></h1>
      <p class="hero-sub">Upload any image. Our AI pipeline identifies watermarks, brand identities, copyright marks — with confidence scores and spatial localization.</p>
    </section>

    <section class="upload-section">
      <div class="upload-zone" id="dropZone">
        <div class="upload-idle" id="uploadIdle">
          <div class="upload-icon-wrap">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect x="4" y="10" width="40" height="30" rx="4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-dasharray="4 3"/>
              <path d="M24 28V18M24 18L19 23M24 18L29 23" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="16" y="34" width="16" height="3" rx="1.5" fill="currentColor" fill-opacity="0.2"/>
            </svg>
          </div>
          <p class="upload-primary">Drop image here</p>
          <p class="upload-secondary">or <label for="fileInput" class="file-label">browse files</label></p>
          <p class="upload-formats">PNG · JPG · WEBP · GIF · up to 10MB</p>
        </div>
        <div class="upload-preview" id="uploadPreview" style="display:none">
          <div class="preview-container">
            <img id="previewImg" alt="Preview" />
            <canvas id="overlayCanvas"></canvas>
          </div>
          <button class="btn-ghost btn-sm" id="clearBtn">✕ Remove image</button>
        </div>
        <input type="file" id="fileInput" accept="image/*" style="display:none"/>
      </div>

      <div class="action-row">
        <button class="btn-analyze" id="analyzeBtn" disabled>
          <span class="btn-icon">◉</span>
          <span id="analyzeBtnText">Analyze Image</span>
        </button>
      </div>

      <div class="status-strip" id="statusStrip">
        <div class="status-dot idle" id="statusDot"></div>
        <span id="statusMsg">Waiting for image upload…</span>
      </div>
    </section>

    <section class="results-section" id="resultsSection" style="display:none">

      <div class="results-header">
        <h2>Detection Results</h2>
        <div class="result-pills" id="resultPills"></div>
      </div>

      <div class="verdict-grid" id="verdictGrid"></div>

      <div class="detections-label">Identified Elements</div>
      <div class="detections-list" id="detectionsList"></div>

      <div class="analysis-panel">
        <div class="panel-header">
          <span class="panel-icon">◈</span>
          <span>AI Analysis Report</span>
        </div>
        <p class="analysis-body" id="analysisBody"></p>
        <div class="tag-cloud" id="tagCloud"></div>
      </div>

    </section>
  </main>

  <footer>
    <div class="footer-inner">
      <span>WaterDetector Pro</span>
      <span class="footer-sep">·</span>
      <span>Powered by Google Gemini Vision API</span>
      <span class="footer-sep">·</span>
      <span>Deploy free on <a href="https://vercel.com" target="_blank">Vercel</a></span>
    </div>
  </footer>

  <script src="app.js"></script>
</body>
</html>
