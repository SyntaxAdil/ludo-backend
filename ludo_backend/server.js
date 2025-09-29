const express = require('express');
  const http = require('http');
  const app = express();
  const server = http.createServer(app);
  const PORT = process.env.PORT || 3000;

  app.get('/health', (req, res) => {
    res.json({status: 'healthy'});
  });

  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });