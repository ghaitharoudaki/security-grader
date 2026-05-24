const axios = require('axios');

const HEADERS = {
  'strict-transport-security': {
    name: 'Strict-Transport-Security (HSTS)',
    description: 'Forces browsers to use HTTPS only.',
    score: 20,
    fix: 'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
  },
  'content-security-policy': {
    name: 'Content-Security-Policy (CSP)',
    description: 'Controls which resources the browser is allowed to load.',
    score: 25,
    fix: "Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self';",
  },
  'x-frame-options': {
    name: 'X-Frame-Options',
    description: 'Prevents your site from being embedded in iframes (clickjacking).',
    score: 15,
    fix: 'X-Frame-Options: DENY',
  },
  'x-content-type-options': {
    name: 'X-Content-Type-Options',
    description: 'Stops browsers from guessing the file type (MIME sniffing).',
    score: 15,
    fix: 'X-Content-Type-Options: nosniff',
  },
  'referrer-policy': {
    name: 'Referrer-Policy',
    description: 'Controls how much referrer info is sent with requests.',
    score: 10,
    fix: 'Referrer-Policy: strict-origin-when-cross-origin',
  },
  'permissions-policy': {
    name: 'Permissions-Policy',
    description: 'Controls access to browser features like camera and microphone.',
    score: 15,
    fix: 'Permissions-Policy: camera=(), microphone=(), geolocation=()',
  },
};

function getLetterGrade(score) {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  let { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  try {
    const response = await axios.get(url, {
      timeout: 8000,
      validateStatus: () => true,
    });

    const receivedHeaders = response.headers;
    let totalScore = 0;
    const results = [];

    for (const [key, info] of Object.entries(HEADERS)) {
      const present = key in receivedHeaders;
      const value = receivedHeaders[key] || null;
      if (present) totalScore += info.score;

      results.push({
        header: info.name,
        description: info.description,
        present,
        value,
        fix: info.fix,
        points: present ? info.score : 0,
        maxPoints: info.score,
      });
    }

    res.json({
      url,
      grade: getLetterGrade(totalScore),
      score: totalScore,
      results,
    });

  } catch (err) {
    res.status(500).json({ error: 'Could not reach that URL. Is it valid and public?' });
  }
}