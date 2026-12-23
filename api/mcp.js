const fs = require('fs');
const path = require('path');

module.exports = function handler(req, res) {
  const root = path.join(__dirname, '..');
  const cardPath = path.join(root, '.well-known', 'mcp', 'server-card.json');

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(200).send(fs.readFileSync(cardPath, 'utf8'));
    return;
  }

  const rpc = req.body || {};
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
      const mdText = fs.readFileSync(path.join(root, 'index.md'), 'utf8');
      result = { content: [{ type: 'text', text: mdText }] };
    }
  }

  res.status(200).json({ jsonrpc: '2.0', id, result });
};
