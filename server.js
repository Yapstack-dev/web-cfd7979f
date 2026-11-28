const express = require('express');
const path = require('path');
const app = express();
const API_URL = (process.env.API_URL || '').replace(/\/+$/, '');

app.get('/health', (req, res) => {
  res.status(API_URL ? 200 : 503).json({ ok: !!API_URL });
});

app.use('/api', express.json(), async (req, res) => {
  if (!API_URL) return res.status(503).json({ error: 'API_URL not set' });
  try {
    const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    const opts = { method: req.method, headers: {} };
    if (!['GET', 'HEAD'].includes(req.method) && req.body !== undefined && Object.keys(req.body || {}).length) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(req.body);
    }
    const r = await fetch(API_URL + req.path + qs, opts);
    const text = await r.text();
    res.status(r.status);
    const ct = r.headers.get('content-type');
    if (ct) res.set('Content-Type', ct);
    res.send(text);
  } catch (e) {
    res.status(502).json({ error: 'Upstream unavailable' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log('listening on ' + port));
