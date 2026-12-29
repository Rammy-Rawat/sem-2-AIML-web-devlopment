const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Helper function to read and serve HTML files using fs
function servePage(filePath, res) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('<h1>500 - Internal Server Error</h1>');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send(data);
  });
}

app.get('/', (req, res) => {
  servePage(path.join(__dirname, 'pages', 'index.html'), res);
});

app.get('/about', (req, res) => {
  servePage(path.join(__dirname, 'pages', 'about.html'), res);
});

app.get('/contact', (req, res) => {
  servePage(path.join(__dirname, 'pages', 'contact.html'), res);
});

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

