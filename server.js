const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.zip': 'application/zip'
};

const LINK_HEADER = [
  '</llms.txt>; rel="alternate"; type="text/plain"; title="llms.txt"',
  '</index.md>; rel="alternate"; type="text/markdown"; title="Markdown"',
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"; title="MCP Server Card"'
].join(', ');

function handleMcpRequest(req, res) {
  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    let rpc = {};
    try { rpc = JSON.parse(body || '{}'); } catch (e) { rpc = {}; }
    const id = rpc.id !== undefined ? rpc.id : null;
    const method = rpc.method || '';

    let result = {};
    if (method === 'initialize') {
      result = {
        protocolVersion: '2025-03-26',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'maakikala-storefront', version: '1.0.0' }
      };
    } else if (method === 'tools/list') {
      const cardPath = path.join(ROOT, '.well-known', 'mcp', 'server-card.json');
      const card = JSON.parse(fs.readFileSync(cardPath, 'utf8'));
      result = { tools: card.tools || [] };
    } else if (method === 'tools/call') {
      const params = rpc.params || {};
      const args = params.arguments || {};
      if (params.name === 'check_pincode_delivery') {
        const pin = String(args.pincode || '').trim();
        result = {
          content: [{
            type: 'text',
            text: JSON.stringify({
              valid: /^\d{6}$/.test(pin),
              pincode: pin,
              codAvailable: true,
              estimatedWindow: '3-4 business days'
            })
          }]
        };
      } else {
        const mdText = fs.readFileSync(path.join(ROOT, 'index.md'), 'utf8');
        result = { content: [{ type: 'text', text: mdText }] };
      }
    }

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ jsonrpc: '2.0', id, result }));
  });
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  if (urlPath === '/mcp') {
    if (req.method === 'POST') {
      handleMcpRequest(req, res);
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(fs.readFileSync(path.join(ROOT, '.well-known', 'mcp', 'server-card.json'), 'utf8'));
    }
    return;
  }

  const acceptHeader = (req.headers.accept || '').toLowerCase();
  const isHome = urlPath === '/' || urlPath === '/index.html';
  const wantsMarkdown = isHome && (acceptHeader.includes('text/markdown') || acceptHeader.includes('text/x-markdown'));

  let filePath = path.join(ROOT, wantsMarkdown ? 'index.md' : (urlPath === '/' ? 'index.html' : urlPath));

  // Prevent path traversal outside ROOT
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const headers = {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
      };
      if (isHome) {
        headers['Link'] = LINK_HEADER;
        headers['Vary'] = 'Accept';
      }

      res.writeHead(200, headers);
      res.end(data);
    });
  });
});

server.listen(PORT, () => {
  console.log(`MAA KI KALA storefront running at http://localhost:${PORT}`);
});
