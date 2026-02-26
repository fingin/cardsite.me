#!/usr/bin/env node

const express = require('express');
const { exec } = require('child_process');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const REPO_DIR = __dirname;

// Basic webpage
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>cardsite.me</title>
        <style>
          body {
            font-family: Arial;
            background: #111;
            color: white;
            text-align: center;
            margin-top: 100px;
          }
          h1 { color: #00ffcc; }
        </style>
      </head>
      <body>
        <h1>Welcome to cardsite.me</h1>
        <p>Server running on ${require('os').hostname()}</p>
        <p>Last restart: ${new Date().toLocaleString()}</p>
      </body>
    </html>
  `);
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// --- AUTO UPDATE LOGIC ---

function checkForUpdates() {
  console.log("Checking for updates...");

  exec('git pull', { cwd: REPO_DIR }, (err, stdout, stderr) => {
    if (err) {
      console.error("Git pull failed:", err);
      return;
    }

    if (stdout.includes("Already up to date")) {
      console.log("No updates found.");
    } else {
      console.log("Update detected. Restarting...");
      process.exit(0); // Let systemd or PM2 restart it
    }
  });
}

// Check every 5 minutes
setInterval(checkForUpdates, 5 * 60 * 1000);
