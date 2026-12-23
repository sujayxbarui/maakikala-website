const fs = require('fs');
const path = require('path');

const LINK_HEADER = [
  '</llms.txt>; rel="alternate"; type="text/plain"; title="llms.txt"',
  '</index.md>; rel="alternate"; type="text/markdown"; title="Markdown"',
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"; title="MCP Server Card"'
].join(', ');

module.exports = function handler(req, res) {
  const root = path.join(__dirname, '..');
  const accept = (req.headers.accept || '').toLowerCase();
  const url = (req.url || '').toLowerCase();
  const forceMd = (req.query && req.query.format === 'md') || url.includes('index.md');
  const wantsMarkdown = forceMd || accept.includes('text/markdown') || accept.includes('text/x-markdown');

  const filePath = path.join(root, wantsMarkdown ? 'index.md' : 'index.html');
  const contentType = wantsMarkdown ? 'text/markdown; charset=utf-8' : 'text/html; charset=utf-8';

  res.setHeader('Content-Type', contentType);
  res.setHeader('Link', LINK_HEADER);
  res.setHeader('Vary', 'Accept');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=0, must-revalidate');

  res.status(200).send(fs.readFileSync(filePath, 'utf8'));
};
