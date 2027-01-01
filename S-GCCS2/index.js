// server/match/index.js
// Serviço Node.js para buscar dados de partidas CS2/CSGO via Steam GC
try { require('dotenv').config(); } catch (e) {}
const SteamUser = require('steam-user');
const NodeCS2 = require('node-cs2');
const express = require('express');
const bodyParser = require('body-parser');

const USERNAME = process.env.STEAM_USERNAME || 'seu_usuario';
const PASSWORD = process.env.STEAM_PASSWORD || 'sua_senha';

const user = new SteamUser();
const cs2 = new NodeCS2(user);

const app = express();
app.use(bodyParser.json());

let gcReady = false;

user.logOn({
  accountName: USERNAME,
  password: PASSWORD,
});

user.on('steamGuard', (domain, callback) => {
  console.log('Digite o código Steam Guard:');
  process.stdin.once('data', (code) => {
    callback(code.toString().trim());
  });
});

user.on('loggedOn', () => {
  console.log('✅ Logado na Steam');
  user.gamesPlayed([730]);
});

user.on('appLaunched', (appid) => {
  if (appid === 730) {
    console.log('🚀 CS iniciado, enviando helloGC...');
    cs2.helloGC();
  }
});

cs2.on('connectedToGC', () => {
  console.log('🎮 Conectado ao GC');
  gcReady = true;
});

cs2.on('error', (err) => {
  console.error('❌ Erro no GC:', err);
});

// Endpoint para buscar dados da partida
app.post('/fetch-match', (req, res) => {
  const { shareCode } = req.body;
  if (!gcReady) return res.status(503).json({ error: 'GC não está pronto' });
  if (!shareCode) return res.status(400).json({ error: 'shareCode obrigatório' });

  cs2.requestGame(shareCode);

  cs2.once('matchList', (matches) => {
    if (!matches || matches.length === 0) {
      return res.status(404).json({ error: 'Nenhuma partida encontrada' });
    }
    res.json(matches[0]);
  });
});

const PORT = process.env.MATCH_SERVER_PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor Match rodando em http://localhost:${PORT}`);
});
