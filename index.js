const OllamaBot = require('./ollama-bot.js');
require('dotenv').config();

const bot = new OllamaBot();

async function main() {
  console.log('🚀 Instagram Ollama Bot iniciado');
  console.log(`🎭 Personalidad: ${process.env.BOT_PERSONALITY}`);
  console.log(`🤖 Modelo: ${process.env.OLLAMA_MODEL}`);
  console.log(`👤 Usuario: @${process.env.INSTAGRAM_USERNAME}`);
  console.log('-----------------------------------');

  // Verificar que Ollama está disponible
  const ollamaAvailable = await bot.checkOllamaHealth();
  if (!ollamaAvailable) {
    console.error('⚠️  Ollama no está disponible. Por favor inicia Ollama primero.');
    process.exit(1);
  }

  console.log('\n✅ Listo para responder mensajes!');
  console.log('Escribe "test" para probar una respuesta de ejemplo.');
  console.log('-----------------------------------\n');

  // Para testing, generar una respuesta de ejemplo
  const testMessage = 'Hola, ¿cómo estás?';
  const response = await bot.generateResponse(testMessage);
  
  if (response) {
    console.log(`\n📝 Ejemplo de respuesta generada:`);
    console.log(`Usuario: "${testMessage}"`);
    console.log(`Bot: "${response}"\n`);
  }
}

main().catch(console.error);
