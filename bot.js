const http = require('http');
const mineflayer = require('mineflayer');

// Render'ın uygulamayı açık tutması için mini web sunucusu
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot aktif ve yuruyor!');
}).listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'omeropghf.aternos.me',
    port: 46030, // Sunucuyu her açtığında Bağlan butonundan bu sayıyı kontrol et!
    username: 'AFK_Bot_01',
    version: '1.21.4'
  });

  bot.on('spawn', () => {
    console.log('Bot sunucuya baglandi ve hareket basliyor!');

    const yonler = ['forward', 'back', 'left', 'right'];

    setInterval(() => {
      // Rastgele bir yön seçer (ileri, geri, sağ, sol)
      const secilenYon = yonler[Math.floor(Math.random() * yonler.length)];
      
      // Seçilen yöne yürür ve zıplar
      bot.setControlState(secilenYon, true);
      bot.setControlState('jump', true);

      // 1 saniye sonra durur
      setTimeout(() => {
        bot.setControlState(secilenYon, false);
        bot.setControlState('jump', false);
      }, 1000);

      // Kafasıyla etrafa bakar ve elini sallar
      bot.look(Math.random() * Math.PI * 2, (Math.random() - 0.5) * Math.PI);
      bot.swingArm();
    }, 10000); // Her 10 saniyede bir hareket eder
  });

  bot.on('end', () => {
    console.log('Baglanti kesildi, 15 saniye sonra tekrar deneniyor...');
    setTimeout(createBot, 15000);
  });

  bot.on('error', (err) => {
    console.log('Baglanti hatasi:', err.message);
  });
}

createBot();