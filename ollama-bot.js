const axios = require('axios');
require('dotenv').config();

class OllamaBot {
  constructor() {
    this.ollamaUrl = process.env.OLLAMA_API_URL || 'http://localhost:11434';
    this.model = process.env.OLLAMA_MODEL || 'llama2';
    this.personality = process.env.BOT_PERSONALITY || 'Eres un asistente amable y útil.';
    this.processedMessages = new Set();
  }

  async generateResponse(message) {
    try {
      console.log(`🤖 Generando respuesta para: "${message}"`);
      
      const prompt = `${this.personality}

Usuario: ${message}
Tu respuesta:`;

      const response = await axios.post(`${this.ollamaUrl}/api/generate`, {
        model: this.model,
        prompt: prompt,
        stream: false,
        temperature: 0.7,
      });

      const generatedText = response.data.response.trim();
      return generatedText;
    } catch (error) {
      console.error('❌ Error al generar respuesta con Ollama:', error.message);
      return null;
    }
  }

  async checkOllamaHealth() {
    try {
      const response = await axios.get(`${this.ollamaUrl}/api/tags`, { timeout: 5000 });
      console.log('✅ Ollama está disponible');
      console.log(`📊 Modelos disponibles: ${response.data.models.map(m => m.name).join(', ')}`);
      return true;
    } catch (error) {
      console.error('❌ No se puede conectar a Ollama. Asegúrate de que esté corriendo en localhost:11434');
      return false;
    }
  }

  async sendDirectMessage(username, message) {
    try {
      console.log(`📨 Enviando mensaje a @${username}`);
      // Aquí implementaremos la integración con Instagram CLI
      console.log(`Mensaje: ${message}`);
      return true;
    } catch (error) {
      console.error('❌ Error al enviar mensaje:', error.message);
      return false;
    }
  }
}

module.exports = OllamaBot;
