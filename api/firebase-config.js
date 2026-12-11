const PUBLIC_FIREBASE_KEYS = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
  'measurementId',
];

function envName(key) {
  return `FIREBASE_${key.replace(/[A-Z]/g, (letter) => `_${letter}`).toUpperCase()}`;
}

module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const config = Object.fromEntries(
    PUBLIC_FIREBASE_KEYS.map((key) => [key, process.env[envName(key)] || ''])
  );

  const missing = PUBLIC_FIREBASE_KEYS.filter((key) => !config[key]);
  if (missing.length) {
    return res.status(503).json({
      error: 'Firebase is not configured for this deployment.',
      missing: missing.map(envName),
    });
  }

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json(config);
};
