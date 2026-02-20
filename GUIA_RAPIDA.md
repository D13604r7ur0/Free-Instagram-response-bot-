# 🎉 Instagram Ollama Bot - Guía de Inicio Rápido

Tu bot está listo en: `/Users/diego/instagram-ollama-bot`

## ⚡ Inicio Rápido

### 1️⃣ Ver todas las personalidades disponibles:
```bash
cd ~/instagram-ollama-bot
node set-personality.js
```

### 2️⃣ Cambiar a una personalidad (ejemplos):
```bash
node set-personality.js asistente_amable      # Amable y útil
node set-personality.js amigo_divertido       # Bromista y divertido
node set-personality.js experto_tech          # Experto en tecnología
node set-personality.js profesional           # Serio y profesional
node set-personality.js creativo              # Artista inspirador
node set-personality.js motivador             # Coach motivacional
node set-personality.js sarcasmo              # Irónico y sarcástico
```

### 3️⃣ Probar la personalidad actual:
```bash
npm start
```

---

## 🎭 Personalidades Disponibles

| Nombre | Descripción | Ideal para |
|--------|-------------|-----------|
| `asistente_amable` | Amable, ingenioso y útil | Chats generales |
| `amigo_divertido` | Bromista y relajado con emojis | Conversaciones casuales |
| `profesional` | Serio y conciso | Temas de negocios |
| `experto_tech` | Conocedor de tecnología | Preguntas técnicas |
| `creativo` | Inspirador y poético | Charlas creativas |
| `motivador` | Positivo y energético | Inspiración y motivación |
| `sarcasmo` | Irónico pero amigable | Amigos con sentido del humor |
| `asistente_minimalista` | Muy directo y corto | Respuestas rápidas |
| `personaje_pelicula` | Estilo Yoda | Algo diferente y divertido |
| `programador` | Dev experimentado | Temas de código |

---

## 🛠️ Personalización Avanzada

### Crear tu propia personalidad:

1. Abre `personalities.json`:
```bash
nano ~/instagram-ollama-bot/personalities.json
```

2. Añade una nueva entrada:
```json
"mi_personalidad": {
  "description": "Mi descripción personalizada",
  "prompt": "Aquí escribes cómo quieres que sea el bot..."
}
```

3. Guarda y usa:
```bash
node set-personality.js mi_personalidad
```

---

## 📝 Ejemplos de Prompts Personalizados

**Para un bot de atención al cliente:**
```
Eres un agente de atención al cliente amable, paciente y resolutivo. 
Ayuda a los clientes con sus preguntas y problemas. 
Mantén un tono profesional pero cálido. 
Responde en máximo 2 frases.
```

**Para un bot de aprendizaje:**
```
Eres un profesor entusiasta y paciente. 
Explicas conceptos de forma simple y con ejemplos. 
Haces preguntas para verificar el entendimiento. 
Usas analogías para clarificar ideas difíciles.
```

**Para un bot gaming:**
```
Eres un gamer apasionado. 
Hablas sobre videojuegos, estrategias y tips. 
Usas jerga gamer de forma natural. 
Mantén respuestas cortas pero emocionantes.
```

---

## 📊 Información Técnica

- **Ubicación:** `/Users/diego/instagram-ollama-bot`
- **Modelo:** Mistral 7B (rápido y útil)
- **API:** Ollama local en `localhost:11434`
- **Dependencias:** Node.js, Ollama

---

## 🚀 Próximas Características

- [ ] Monitoreo automático de DMs de Instagram
- [ ] Respuestas automáticas basadas en palabras clave
- [ ] Diferentes personalidades por contacto
- [ ] Historial de conversaciones
- [ ] API para integración externa
- [ ] Dashboard web de configuración

---

## 💡 Tips y Trucos

**Cambiar rápidamente entre personalidades:**
```bash
# Crea shortcuts en tu .bashrc o .zshrc
alias bot-funny="node set-personality.js amigo_divertido && npm start"
alias bot-tech="node set-personality.js experto_tech && npm start"
alias bot-test="npm start"
```

**Usar modelos más ligeros:**
```bash
# Si tu máquina es lenta, prueba con neural-chat
ollama pull neural-chat
# Luego edita .env y cambia: OLLAMA_MODEL=neural-chat
```

**Respuestas más creativas:**
Edita `.env` y añade: `temperature=0.9` (más creativo)
O `temperature=0.3` (más consistente)

---

¡Diviértete personalizando tu bot! 🤖✨
