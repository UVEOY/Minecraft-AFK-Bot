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
    
    setTimeout(() => {
      bot.chat('/register BotPass123 BotPass123');
      bot.chat('/login BotPass123');
    }, 2000);

    clearInterval(moveInterval);
    moveInterval = setInterval(() => {
      if (!bot || !bot.entity) return;
      const yaw = Math.random() * Math.PI * 2;
      bot.look(yaw, 0, true);
    }, 10000);
  });

  bot.on('death', () => {
    console.log('Bot died, respawning...');
    bot.respawn();
  });

  bot.on('kicked', (reason) => {
    console.log('Kicked for:', reason);
  });

  bot.on('end', () => {
    console.log('Disconnected, reconnecting in 10s...');
    clearInterval(moveInterval);
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    console.log('Error:', err.message);
  });
}

createBot();
