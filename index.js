const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.use('/', createProxyMiddleware({
  target: 'https://api.elevenlabs.io',
  changeOrigin: true,
  onProxyReq: (proxyReq, req) => {
    if (req.headers['xi-api-key']) {
      proxyReq.setHeader('xi-api-key', req.headers['xi-api-key']);
    }
  }
}));

app.listen(process.env.PORT || 3000, () => console.log('ElevenLabs proxy running'));
