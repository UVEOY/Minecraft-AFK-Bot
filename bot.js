const mineflayer = require('mineflayer');
const http = require('http');
const config = require('./config.json');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running 24/7');
}).listen(process.env.PORT || 3000);

let bot;
let moveInterval;

function createBot() {
  bot = mineflayer.createBot({
    host: config.serverHost,
    port: config.serverPort,
    username: config.botUsername,
    version: '1.21.4'
  });

  bot.on('spawn', () => {
    console.log('Bot joined the server!');
    clearInterval(moveInterval);
    moveInterval = setInterval(() => {
      if (!bot || !bot.entity) return;
      bot.setControlState('jump', true);
      bot.setControlState('forward', true);
      setTimeout(() => {
        if (bot && bot.entity) {
          bot.setControlState('jump', false);
          bot.setControlState('forward', false);
        }
      }, 500);
    }, 3000);
  });

  bot.on('death', () => {
    console.log('Bot died, respawning...');
    bot.respawn();
  });

  bot.on('end', () => {
    console.log('Disconnected, reconnecting in 5s...');
    clearInterval(moveInterval);
    setTimeout(createBot, 5000);
  });

  bot.on('error', (err) => {
    console.log('Error:', err.message);
  });
}

createBot();
