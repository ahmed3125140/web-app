const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const DIR = __dirname;

const server = http.createServer((req, res) => {
  let filePath = path.join(DIR, req.url === '/' ? 'index.html' : req.url);
  
  // Default to index.html for routes without extensions
  if (!path.extname(filePath)) {
    filePath = path.join(DIR, 'index.html');
  }
  
  // Check if file exists
  if (!fs.existsSync(filePath)) {
    filePath = path.join(DIR, 'index.html');
  }
  
  // Set MIME types
  const ext = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain'
  };

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('File not found');
      return;
    }
    
    res.writeHead(200, { 
      'Content-Type': mimeTypes[ext] || 'text/plain',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 MarkhINT Server running at: http://localhost:${PORT}`);
  console.log(`📡 Open your browser and navigate to the link above`);
  console.log(`🔐 Default login: Enter any codename`);
});