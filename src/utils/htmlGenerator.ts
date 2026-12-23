import { LifeEventRecord } from '../types';

export function generateStandaloneHtml(record: LifeEventRecord): string {
  if (record.standaloneHtml && record.standaloneHtml.trim().length > 0) {
    return record.standaloneHtml;
  }

  const statGridHtml = record.stats && record.stats.length > 0
    ? `
                <div class="stat-grid">
${record.stats.map(s => `                    <div class="stat-card">
                        <span class="stat-number">${s.number}</span>
                        <span class="stat-label">${s.label}</span>
                    </div>`).join('\n')}
                </div>`
    : '';

  const highlightBoxHtml = record.coreInnovation
    ? `
                <div class="highlight-box">
                    <p><strong>Core Highlight:</strong> ${record.coreInnovation}</p>
                </div>`
    : '';

  const imageHtml = record.includeImage && record.imagePath
    ? `                <img src="${record.imagePath}" alt="${record.title}" class="hero-img">`
    : '';

  const problemHtml = record.problemBullets && record.problemBullets.length > 0
    ? `
            <!-- Context & Problem -->
            <div class="card col-8">
                <h2>The Context & Problem</h2>
                <ul>
${record.problemBullets.map(b => `                    <li>${b}</li>`).join('\n')}
                </ul>
            </div>`
    : '';

  const phasesHtml = record.phases && record.phases.length > 0
    ? `
            <!-- Process & Methodology -->
            <div class="card col-6">
                <h2>Execution & Methodology</h2>
${record.phases.map(p => `                <div class="phase-card">
                    <div class="phase-header">
                        <div class="phase-number">${p.number}</div>
                        <h3>${p.title}</h3>
                    </div>
                    <p>${p.description}</p>
                </div>`).join('\n')}
            </div>`
    : '';

  const outcomesHtml = record.outcomes && record.outcomes.length > 0
    ? `
            <!-- Outcomes & Impact -->
            <div class="card col-${phasesHtml ? '6' : '12'}">
                <h2>Key Outcomes & Impact</h2>
                <ul>
${record.outcomes.map(o => `                    <li>${o}</li>`).join('\n')}
                </ul>
            </div>`
    : '';

  const pillsHtml = record.keywords && record.keywords.length > 0
    ? record.keywords.map(k => `                    <span class="pill">${k}</span>`).join('\n')
    : `                    <span class="pill">Systems</span>\n                    <span class="pill">Technology</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${record.title} | MJ Nyamdavaa</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        :root { 
            --bg: #ffffff; 
            --card: #f9fafb; 
            --border: #e5e7eb; 
            --accent: #6366f1;
            --text: #111827; 
            --text-dim: #6b7280; 
        }
        
        * { margin: 0; padding: 0; box-sizing: border-box; transition: all 0.3s ease; }
        
        body { 
            background: var(--bg); 
            color: var(--text); 
            font-family: 'Plus Jakarta Sans', sans-serif; 
            line-height: 1.6; 
            padding: 40px 20px;
            position: relative;
            min-height: 100vh;
        }
        
        #gradient-canvas { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none; }
        .container { max-width: 1000px; margin: 0 auto; }
        
        .back-link { 
            color: var(--text-dim); 
            text-decoration: none; 
            font-size: 0.9rem; 
            margin-bottom: 40px; 
            display: block; 
            font-weight: 500; 
        }
        .back-link:hover { color: var(--accent); }
        
        .project-header { margin-bottom: 60px; }
        
        .badge { 
            display: inline-block; 
            padding: 4px 12px; 
            background: #eef2ff; 
            border: 1px solid #c7d2fe; 
            border-radius: 100px; 
            color: var(--accent); 
            font-size: 0.8rem; 
            font-weight: 600; 
            margin-bottom: 15px;
        }
        
        h1 { 
            font-size: clamp(2.5rem, 5vw, 3.5rem); 
            letter-spacing: -0.04em; 
            margin-bottom: 10px; 
            font-weight: 700; 
            color: #000; 
        }
        
        .bento-grid { 
            display: grid; 
            grid-template-columns: repeat(12, 1fr); 
            gap: 20px; 
            grid-auto-flow: row dense;
        }
        
        .card { 
            background: var(--card); 
            border: 1px solid var(--border); 
            border-radius: 24px; 
            padding: 32px;
            display: flex;
            flex-direction: column;
        }
        
        .card:hover { 
            border-color: #d1d5db; 
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); 
        }
        
        .col-12 { grid-column: span 12; }
        .col-8 { grid-column: span 8; }
        .col-6 { grid-column: span 6; }
        .col-4 { grid-column: span 4; }
        
        .hero-img { 
            width: 100%; 
            border-radius: 20px; 
            margin-bottom: 24px; 
            border: 1px solid var(--border); 
            background: #eee; 
        }

        h2 { 
            font-size: 1.1rem; 
            margin-bottom: 16px; 
            color: var(--text); 
            text-transform: uppercase; 
            letter-spacing: 0.1em; 
            font-weight: 700; 
        }
        
        h3 {
            font-size: 1rem;
            margin: 20px 0 12px;
            color: var(--text);
            font-weight: 600;
        }
        
        p { 
            color: var(--text-dim); 
            font-size: 1rem; 
            margin-bottom: 1rem; 
        }
        
        ul {
            margin-left: 20px;
            color: var(--text-dim);
        }
        
        li {
            margin-bottom: 8px;
            font-size: 0.95rem;
        }
        
        .pill { 
            display: inline-block; 
            background: #fff; 
            border: 1px solid var(--border); 
            padding: 5px 12px; 
            border-radius: 100px; 
            font-size: 0.75rem; 
            color: var(--text-dim); 
            margin: 0 5px 8px 0; 
            font-weight: 500; 
        }
        
        .stat-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 16px;
            margin: 24px 0;
        }
        
        .stat-card {
            background: white;
            border: 1px solid var(--accent);
            border-radius: 16px;
            padding: 20px;
            text-align: center;
        }
        
        .stat-number {
            font-size: 2rem;
            font-weight: 700;
            color: var(--accent);
            display: block;
            margin-bottom: 4px;
        }
        
        .stat-label {
            color: var(--text-dim);
            font-size: 0.8rem;
        }
        
        .highlight-box {
            background: white;
            border-left: 4px solid var(--accent);
            padding: 20px;
            margin: 20px 0;
            border-radius: 8px;
        }
        
        .highlight-box p {
            margin: 0;
            color: var(--text);
        }
        
        .phase-card {
            background: white;
            border: 2px solid var(--border);
            border-radius: 16px;
            padding: 24px;
            margin-bottom: 16px;
        }
        
        .phase-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 12px;
        }
        
        .phase-number {
            width: 40px;
            height: 40px;
            background: var(--accent);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            font-weight: 700;
            flex-shrink: 0;
        }
        
        .phase-card h3 {
            margin: 0;
            text-transform: none;
            letter-spacing: 0;
        }
        
        .meta-label { 
            color: var(--accent); 
            font-weight: 700; 
            display: block; 
            font-size: 0.7rem; 
            text-transform: uppercase; 
            margin-bottom: 4px; 
        }
        
        .meta-val { 
            color: var(--text); 
            font-size: 0.95rem; 
            margin-bottom: 15px; 
            display: block; 
        }
        
        .nav-footer { 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
            width: 100%; 
        }
        
        .nav-btn { 
            color: var(--accent); 
            text-decoration: none; 
            font-weight: 600; 
            font-size: 0.9rem; 
            padding: 8px 16px;
            border-radius: 8px;
        }
        
        .nav-btn:hover { background: var(--card); }
        
        footer { 
            text-align: center; 
            padding: 40px 0; 
            color: var(--text-dim); 
            font-size: 0.8rem; 
        }
        
        @media (max-width: 768px) { 
            .col-8, .col-6, .col-4 { grid-column: span 12; }
        }
    </style>
    
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-LZMTG4H1GP"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-LZMTG4H1GP');
    </script>
</head>
<body>
    <canvas id="gradient-canvas"></canvas>
    <div class="container">
        <a href="index.html" class="back-link">← Back to Portfolio</a>
        
        <div class="project-header">
            <div class="badge">${record.badge || 'Technical Project'}</div>
            <h1>${record.title}</h1>
            <p style="color: var(--text-dim); font-size: 1.2rem;">${record.subtitle}</p>
        </div>

        <div class="bento-grid">
            <!-- Overview -->
            <div class="card col-12">
${imageHtml}
                <h2>Project Overview</h2>
                <p>${record.overview}</p>
${highlightBoxHtml}
${statGridHtml}
            </div>

${problemHtml}

            <!-- Project Meta -->
            <div class="card col-4">
                <h2>Project Meta</h2>
                <span class="meta-label">Status</span>
                <span class="meta-val">Completed</span>
                
                <span class="meta-label">Institution / Issuer</span>
                <span class="meta-val">${record.institution || 'Tulsa Community College'}</span>
                
                <span class="meta-label">Date</span>
                <span class="meta-val">${record.dateStr || '2026'}</span>

                <h2 style="margin-top: 24px;">Core Skills</h2>
                <div style="margin-top: 10px;">
${pillsHtml}
                </div>
            </div>

${phasesHtml}
${outcomesHtml}

            <!-- Navigation Footer -->
            <div class="card col-12">
                <div class="nav-footer">
                    <a href="index.html" class="nav-btn">← Back to Portfolio</a>
                    <a href="mailto:mjnyamdavaa1@gmail.com?subject=Regarding ${encodeURIComponent(record.title)}" class="nav-btn">Contact About Project →</a>
                </div>
            </div>
        </div>
    </div>

    <footer>
        <p>© 2026 MJ Nyamdavaa. All rights reserved.</p>
    </footer>
    
    <script>
        const canvas = document.getElementById('gradient-canvas');
        const ctx = canvas.getContext('2d');
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let targetX = mouseX;
        let targetY = mouseY;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        document.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
        });

        function animate() {
            mouseX += (targetX - mouseX) * 0.05;
            mouseY += (targetY - mouseY) * 0.05;

            const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 600);
            gradient.addColorStop(0, 'rgba(99, 102, 241, 0.15)');
            gradient.addColorStop(0.5, 'rgba(99, 102, 241, 0.05)');
            gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            requestAnimationFrame(animate);
        }
        animate();
    </script>
</body>
</html>`;
}

export function downloadHtmlFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
