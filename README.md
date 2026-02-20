# 🤖 Instagram Ollama Bot

Conecta tu Ollama local con Instagram CLI para responder automáticamente DMs con personalidad.

## 🚀 Instalación

1. **Requisitos previos:**
   - Node.js instalado
   - Ollama ejecutándose localmente en `localhost:11434`
   - Instagram CLI instalado y autenticado

2. **Clona o descarga este proyecto**

3. **Instala dependencias:**
   ```bash
   npm install
   ```

4. **Configura tu bot en `.env`:**
   ```bash
   cp .env.example .env
   nano .env
   ```

## ⚙️ Configuración

Edita el archivo `.env` para personalizar:

- **OLLAMA_API_URL**: URL de tu Ollama local (default: http://localhost:11434)
- **OLLAMA_MODEL**: Modelo a usar (default: llama2) - prueba con: `mistral`, `neural-chat`, `orca-mini`, etc.
- **BOT_PERSONALITY**: Define cómo actúa el bot (personalidad, tono, reglas)
- **INSTAGRAM_USERNAME**: Tu usuario de Instagram
- **CHECK_INTERVAL**: Intervalo de revisión de mensajes en ms

### 🎭 Ejemplos de Personalidad:

```
# Asistente profesional
BOT_PERSONALITY=Eres un asistente profesional, serio y conciso. Responde de forma clara en máximo 1 frase.

# Asistente divertido
BOT_PERSONALITY=Eres un amigo divertido y bromista. Usa emojis, bromas y mantén un tono relajado.

# Asistente técnico
BOT_PERSONALITY=Eres un experto en tecnología. Ayuda con problemas técnicos de forma clara y útil.

# Bot creativo
BOT_PERSONALITY=Eres un artista creativo. Inspira a otros, usa metáforas y poesía en tus respuestas.
```

## 🏃 Uso

### Prueba rápida (test):
```bash
node index.js
```

Esto verificará que Ollama esté disponible y generará una respuesta de ejemplo.

### Próximas características:
- Monitoreo automático de DMs
- Respuestas automáticas basadas en triggers
- Múltiples personalidades por contacto
- Integración completa con Instagram CLI

## 📋 Requisitos de Ollama

Asegúrate de tener Ollama corriendo:
```bash
ollama serve
```

Para usar un modelo específico:
```bash
ollama pull mistral
```

Modelos recomendados:
- `mistral` - Rápido y útil (7B)
- `llama2` - Versátil (7B, 13B, 70B)
- `orca-mini` - Ligero (3B)
- `neural-chat` - Optimizado para chat (7B)

## 🔧 Solución de problemas

**Error: No se puede conectar a Ollama**
- Verifica que Ollama esté ejecutándose: `ollama serve`
- Confirma que esté en `http://localhost:11434`

**Respuestas lentas**
- Usa un modelo más ligero: `orca-mini`, `neural-chat`
- Aumenta `CHECK_INTERVAL` en `.env`

**Modelo no encontrado**
- Descargalo con: `ollama pull nombre-modelo`

## 📝 Notas

⚠️ **Disclaimer**: Instagram CLI es no oficial. El uso de bots puede violar ToS de Instagram. Úsalo responsablemente.

## 📄 Licencia

MIT
