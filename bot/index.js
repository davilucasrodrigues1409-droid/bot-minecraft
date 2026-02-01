const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'MultiVerseBR-Y3Z9.aternos.me:56221', // O IP do seu servidor
  port: 56221,                     // A porta (números) do seu servidor
  username: 'Bot_MultiVerse',      // O nome que o bot terá no jogo
  version: false                   // Isso faz ele entrar em qualquer versão
})

// Mensagem no painel da Discloud para avisar que deu certo
bot.on('login', () => {
  console.log('✅ O bot entrou no MultiVerse BR e está segurando a vaga!')
})

// Se o bot for expulso, ele avisa o motivo
bot.on('kicked', (reason) => {
  console.log('⚠️ Fui expulso por: ' + reason)
})

// Se der erro de conexão, ele avisa aqui
bot.on('error', (err) => {
  console.log('❌ Erro: ' + err)
})