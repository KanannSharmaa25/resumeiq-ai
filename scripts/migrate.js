const dotenv = require('dotenv');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Load .env.local
dotenv.config({ path: path.join(__dirname, '../.env.local') });

// Run prisma db push
const prisma = spawn('npx', ['prisma', 'db', 'push'], {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit',
  shell: true
});

prisma.on('close', (code) => {
  process.exit(code);
});
