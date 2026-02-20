#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
require('dotenv').config();

const personalitiesPath = path.join(__dirname, 'personalities.json');
const envPath = path.join(__dirname, '.env');

const personalities = JSON.parse(fs.readFileSync(personalitiesPath, 'utf-8'));

console.log('\n🎭 Personalidades disponibles:\n');

const entries = Object.entries(personalities.personalities);
entries.forEach(([key, value], index) => {
  console.log(`${index + 1}. ${key}`);
  console.log(`   ${value.description}`);
  console.log();
});

const personalityKey = process.argv[2];

if (!personalityKey) {
  console.log('Uso: node set-personality.js [nombre]');
  console.log('\nEjemplos:');
  console.log('  node set-personality.js asistente_amable');
  console.log('  node set-personality.js amigo_divertido');
  console.log('  node set-personality.js experto_tech\n');
  process.exit(0);
}

const personality = personalities.personalities[personalityKey];

if (!personality) {
  console.error(`❌ Personalidad "${personalityKey}" no encontrada.\n`);
  process.exit(1);
}

// Read current .env
let envContent = fs.readFileSync(envPath, 'utf-8');

// Replace or add BOT_PERSONALITY
const personalityEscaped = personality.prompt.replace(/"/g, '\\"');
const newPersonalityLine = `BOT_PERSONALITY=${personality.prompt}`;

if (envContent.includes('BOT_PERSONALITY=')) {
  envContent = envContent.replace(/BOT_PERSONALITY=.+/m, newPersonalityLine);
} else {
  envContent += `\n${newPersonalityLine}`;
}

fs.writeFileSync(envPath, envContent);

console.log(`✅ Personalidad cambiada a: ${personalityKey}`);
console.log(`📝 ${personality.description}`);
console.log(`\n💡 Ejecuta "npm start" para usar esta personalidad.\n`);
