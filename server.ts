import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Google Gen AI client with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Helper to sanitize slug and filename
function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .substring(0, 40);
}

// Generate complete standalone HTML file matching mjnyamdavaa.com exactly
function buildStandaloneHtml(data: {
  title: string;
  badge: string;
  subtitle: string;
  overview: string;
  coreInnovation?: string;
  stats: Array<{ number: string; label: string }>;
  problemBullets: string[];
  keywords: string[];
  phases: Array<{ number: number; title: string; description: string }>;
  outcomes: string[];
  role?: string;
  dateStr?: string;
  institution?: string;
  includeImage?: boolean;
  imagePath?: string;
  nextProjectHref?: string;
}): string {
  const statGridHtml = data.stats && data.stats.length > 0
    ? `
                <div class="stat-grid">
${data.stats.map(s => `                    <div class="stat-card">
                        <span class="stat-number">${s.number}</span>
                        <span class="stat-label">${s.label}</span>
                    </div>`).join('\n')}
                </div>`
    : '';

  const highlightBoxHtml = data.coreInnovation
    ? `
                <div class="highlight-box">
                    <p><strong>Core Highlight:</strong> ${data.coreInnovation}</p>
                </div>`
    : '';

  const imageHtml = data.includeImage && data.imagePath
    ? `                <img src="${data.imagePath}" alt="${data.title}" class="hero-img">`
    : '';

  const problemHtml = data.problemBullets && data.problemBullets.length > 0
    ? `
            <!-- Key Details & Context -->
            <div class="card col-8">
                <h2>The Context & Problem</h2>
                <ul>
${data.problemBullets.map(b => `                    <li>${b}</li>`).join('\n')}
                </ul>
            </div>`
    : '';

  const phasesHtml = data.phases && data.phases.length > 0
    ? `
            <!-- Process & Methodology -->
            <div class="card col-6">
                <h2>Execution & Methodology</h2>
${data.phases.map(p => `                <div class="phase-card">
                    <div class="phase-header">
                        <div class="phase-number">${p.number}</div>
                        <h3>${p.title}</h3>
                    </div>
                    <p>${p.description}</p>
                </div>`).join('\n')}
            </div>`
    : '';

  const outcomesHtml = data.outcomes && data.outcomes.length > 0
    ? `
            <!-- Outcomes & Impact -->
            <div class="card col-${phasesHtml ? '6' : '12'}">
                <h2>Key Outcomes & Impact</h2>
                <ul>
${data.outcomes.map(o => `                    <li>${o}</li>`).join('\n')}
                </ul>
            </div>`
    : '';

  const pillsHtml = data.keywords && data.keywords.length > 0
    ? data.keywords.map(k => `                    <span class="pill">${k}</span>`).join('\n')
    : `                    <span class="pill">Systems</span>\n                    <span class="pill">Computing</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.title} | MJ Nyamdavaa</title>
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
            <div class="badge">${data.badge || 'Technical Project'}</div>
            <h1>${data.title}</h1>
            <p style="color: var(--text-dim); font-size: 1.2rem;">${data.subtitle}</p>
        </div>

        <div class="bento-grid">
            <!-- Overview -->
            <div class="card col-12">
${imageHtml}
                <h2>Project Overview</h2>
                <p>${data.overview}</p>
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
                <span class="meta-val">${data.institution || 'Tulsa Community College'}</span>
                
                <span class="meta-label">Date</span>
                <span class="meta-val">${data.dateStr || '2026'}</span>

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
                    <a href="mailto:mjnyamdavaa1@gmail.com?subject=Regarding ${encodeURIComponent(data.title)}" class="nav-btn">Contact About Project →</a>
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

// Endpoint: Transform a raw student event following the 3 strict rules
app.post('/api/transform-event', async (req, res) => {
  try {
    const { 
      rawInput, 
      category = 'Technical Projects', 
      includeImage = false, 
      imagePath = '', 
      customFilename = '' 
    } = req.body;

    if (!rawInput || typeof rawInput !== 'string' || !rawInput.trim()) {
      return res.status(400).json({ error: 'Please provide event details or a quick note.' });
    }

    const systemInstruction = `You are the Career & Portfolio Engine for MJ Nyamdavaa (www.mjnyamdavaa.com), a Computer Information Systems student graduating Fall 2026.
You take messy raw notes or voice transcripts of life events and output structured portfolio content for www.mjnyamdavaa.com and ATS resume bullets.

STRICT NON-NEGOTIABLE RULES:
1. RULE 1 (VERIFIABLE SCOPE RULE):
   - NEVER invent fake enterprise production scales (e.g. do NOT fabricate "$50k saved", "10,000 servers", "99.9% uptime" for student coursework).
   - Only describe verifiable student/academic scope (e.g. "passed 100% of test suites", "parsed 500+ log lines", "authorized by Pearson/Google", "aligned with IBC code").
   - Explicitly flag any inferred metric with isVerifiedByUser: false.

2. RULE 2 (SAFE ASSET FALLBACK):
   - You must structure the project so it looks 100% complete and polished using Bento grid cards, stat cards, highlight boxes, and phase cards even if NO image exists.

3. RULE 3 (DOMAIN-AUTHENTIC FRAMING RULE):
   - Generate resume bullets across 4 strictly separated domain lenses without forced jargon:
     A. IT Support & Systems: hardware, diagnostics, Linux/CLI, ticketing, active listening, user onboarding, reliability.
     B. Software & Computational: Python/JavaScript logic, modular design, Git, simulation, systems thinking.
     C. Data Analysis & AI: descriptive statistics, prompt engineering, exploratory analysis, data interpretation.
     D. Client Services & Leadership: conflict mediation, advising, stakeholder communication, program success rates.

Return strictly valid JSON conforming to:
{
  "title": "Clean, punchy project title",
  "slug": "url-friendly-slug",
  "filename": "slug.html",
  "badge": "Category Badge (e.g. Academic Lab, Certification, Systems Design)",
  "subtitle": "1-line subtitle explaining the focus",
  "dateStr": "e.g. Fall 2026 or Sep 2026",
  "institution": "e.g. Tulsa Community College | Pearson | Google | OSU",
  "overview": "Comprehensive 2-paragraph project overview explaining context, decisions, and outcomes.",
  "coreInnovation": "Key highlight or innovation for the highlight box",
  "stats": [
    { "number": "e.g. 100% or 500+", "label": "Short label (e.g. Test Cases Passed)" }
  ],
  "problemBullets": [
    "3-4 bullet points detailing the problem or context"
  ],
  "phases": [
    { "number": 1, "title": "Phase 1 title", "description": "Phase 1 description" },
    { "number": 2, "title": "Phase 2 title", "description": "Phase 2 description" }
  ],
  "outcomes": [
    "3 specific technical outcomes or takeaways"
  ],
  "keywords": ["5-6 relevant technical skills/tools"],
  "indexCardSummary": "Concise 1-2 sentence description for the index.html card",
  "metrics": [
    { "text": "Verified or inferred metric", "isVerifiedByUser": false }
  ],
  "fourLenses": {
    "itSupport": [
      "2-3 ATS resume bullets framed for IT Support & Systems roles"
    ],
    "software": [
      "2-3 ATS resume bullets framed for Software & Computational roles"
    ],
    "dataAi": [
      "2-3 ATS resume bullets framed for Data Analysis & AI roles"
    ],
    "clientLeadership": [
      "2-3 ATS resume bullets framed for Client Services & Leadership roles"
    ]
  },
  "recruiterTip": "1-sentence practical tip for MJ's year-end employment goal"
}`;

    const prompt = `Candidate: MJ Nyamdavaa
Education: A.S. in Computer Information Systems (Tulsa Community College, Expected Fall 2026)
Previous Studies: Architecture (OSU, Montana State, MUST)
Website: www.mjnyamdavaa.com
Category: ${category}
User Raw Notes:
"${rawInput}"

Generate the complete structured JSON response adhering strictly to Rules 1, 2, and 3.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.6,
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    
    // Compute exact slug and filename
    const computedSlug = customFilename 
      ? toSlug(customFilename.replace(/\.html$/, ''))
      : (parsed.slug ? toSlug(parsed.slug) : toSlug(parsed.title || `project-${Date.now()}`));
    
    const finalFilename = `${computedSlug}.html`;
    parsed.slug = computedSlug;
    parsed.filename = finalFilename;

    // Build the standalone HTML file matching mjnyamdavaa.com
    const standaloneHtml = buildStandaloneHtml({
      title: parsed.title,
      badge: parsed.badge,
      subtitle: parsed.subtitle,
      overview: parsed.overview,
      coreInnovation: parsed.coreInnovation,
      stats: parsed.stats || [],
      problemBullets: parsed.problemBullets || [],
      keywords: parsed.keywords || [],
      phases: parsed.phases || [],
      outcomes: parsed.outcomes || [],
      institution: parsed.institution,
      dateStr: parsed.dateStr,
      includeImage: Boolean(includeImage && imagePath),
      imagePath: imagePath || '',
    });

    // Build index.html card snippets
    const indexCardHtmlCol6 = `<!-- Paste inside <main class="bento-grid"> under "Selected Technical & Design Projects" -->
<div class="card col-6">
    <h2>${parsed.title}</h2>
    <p>${parsed.indexCardSummary || parsed.subtitle}</p>
    <a href="${finalFilename}" class="btn">Explore →</a>
</div>`;

    const indexCardHtmlCol4 = `<!-- Paste inside <main class="bento-grid"> under "Selected Technical & Design Projects" -->
<div class="card col-4">
    <h2>${parsed.title}</h2>
    <p>${parsed.indexCardSummary || parsed.subtitle}</p>
    <a href="${finalFilename}" class="btn">Explore →</a>
</div>`;

    return res.json({
      success: true,
      data: {
        ...parsed,
        standaloneHtml,
        indexCardHtmlCol6,
        indexCardHtmlCol4,
      },
    });
  } catch (error: any) {
    console.error('Error transforming event:', error);
    return res.status(500).json({
      error: 'Failed to transform event',
      message: error?.message || 'Error occurred while running Gemini model',
    });
  }
});

// Endpoint: Analyze Portfolio Readiness against end-of-year hiring goal
app.post('/api/analyze-portfolio', async (req, res) => {
  try {
    const { events = [], targetRole = 'Software Engineer', candidateName = 'MJ Nyamdavaa' } = req.body;

    const systemInstruction = `You are an elite Senior Technical Recruiter & Hiring Committee member evaluating student candidates for immediate hiring.
The candidate is ${candidateName}, a Computer Information Systems student at Tulsa Community College (graduating Fall 2026) with previous background in computational architecture/systems (OSU).
Candidate goal: Land an offer by the end of this year in the target role: "${targetRole}".
Personal website: www.mjnyamdavaa.com

Evaluate the candidate's portfolio items objectively.
STRICT GUIDELINES:
- Grade realistically based ONLY on the actual verified items provided.
- Identify verified strengths strictly from the candidate's actual events and website credentials (e.g. CompTIA A+ Core 1, Google AI Career Certificate).
- Never hallucinate, assume, or fabricate any projects, tools, or experiences not explicitly provided.
- Point out concrete technical blind spots for the target role "${targetRole}" to help the candidate prepare.
- Provide a rigorous 4-Week Sprint Plan with concrete weekly deliverables to get hired before year-end.
- Output valid JSON conforming to the schema.`;

    const prompt = `Candidate: ${candidateName}
Target Role: ${targetRole}
Current Portfolio Events Logged (${events.length} items):
${JSON.stringify(events, null, 2)}

Analyze this profile and generate an audit response in valid JSON conforming to:
{
  "readinessScore": 82,
  "readinessTier": "Interview Ready (Tier 1)",
  "standoutStrengths": [
    "3-4 key verified strengths that impress recruiters"
  ],
  "criticalGaps": [
    "2-3 specific technical gaps to close for this target role before year-end"
  ],
  "recommendedHomepageHero": {
    "headline": "A punchy, recruiter-targeted headline for www.mjnyamdavaa.com",
    "subheading": "A 2-sentence summary showcasing systems competency, verifiable projects, and immediate availability."
  },
  "thirtyDayRoadmap": [
    {
      "week": "Week 1: Foundations",
      "action": "Immediate high-leverage action item",
      "reason": "Why recruiters look for this"
    },
    {
      "week": "Week 2: Deep Dives",
      "action": "Technical demonstration",
      "reason": "How this validates your abilities"
    },
    {
      "week": "Week 3: Outreach & Polish",
      "action": "Portfolio sync and direct applications",
      "reason": "Direct hiring manager engagement"
    },
    {
      "week": "Week 4: Closing Offers",
      "action": "Interview preparation and STAR bullet reviews",
      "reason": "Converting interviews to offers"
    }
  ],
  "recruiterAdvice": "Direct strategic summary on how MJ should position their background to close a job offer by year-end."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.5,
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({
      success: true,
      data: parsed,
    });
  } catch (error: any) {
    console.error('Error analyzing portfolio:', error);
    return res.status(500).json({
      error: 'Failed to analyze portfolio',
      message: error?.message || 'Error occurred while running audit',
    });
  }
});

// Endpoint: Dedicated Career & Portfolio Coach
app.post('/api/advisor-chat', async (req, res) => {
  try {
    const { message, history = [], targetRole = 'Software Engineer' } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemInstruction = `You are the dedicated Career Coach & Portfolio Strategist for MJ Nyamdavaa (www.mjnyamdavaa.com).
Candidate verified background:
- Current Education: Tulsa Community College, A.S. in Computer Information Systems (graduating Fall 2026).
- Prior studies: Oklahoma State University, Montana State University (computational design, architecture, ANSYS Fluent).
- Verified Credentials: CompTIA A+ Core 1: Mobile Devices (Pearson/Coursera, ID: 7ZYFPOFQUZH8), Google: AI for Writing & Communicating (Google/Coursera, ID: LY62RTWOYNZP).
- Professional experience on www.mjnyamdavaa.com: Manager at Monarch Agency (international placement, 98% placement rate, 100+ students), New Student Orientation Leader (Tulsa Community College), Staff Reporter (The O'Colly), Resident Advisor (Montana State University), Media Manager.
- Technical skills on website: Python Fundamentals, JavaScript, HTML5/CSS3, Git/GitHub, Linux/UNIX Command Line, Shell Scripting, Networking fundamentals.
- Target goal: Land an offer in tech before the end of this year in role: "${targetRole}".
- ABSOLUTE RULE: Never invent, assume, or suggest experiences, job titles, or metrics that MJ never had. Only give strategic advice based on MJ's real, verified background and what MJ tells you in this conversation.`;

    const chatHistoryText = history.slice(-6).map((m: any) => `${m.role === 'user' ? 'MJ' : 'Coach'}: ${m.content}`).join('\n\n');
    const prompt = `${chatHistoryText ? `Recent conversation context:\n${chatHistoryText}\n\n` : ''}MJ asks: "${message}"\n\nProvide coaching specifically tailored to MJ's goal of landing a ${targetRole} offer by year-end:`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({
      success: true,
      reply: response.text || 'Keep pushing! How else can I help tailor your portfolio or applications?',
    });
  } catch (error: any) {
    console.error('Error in advisor chat:', error);
    return res.status(500).json({
      error: 'Failed to process coach query',
      message: error?.message || 'Error occurred',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FolioFlow server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
