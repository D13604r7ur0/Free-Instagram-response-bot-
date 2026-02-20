# Contributing to Instagram Ollama Bot

## 🎯 Our Commitment

We welcome contributions! This project aims to create a fun, creative way to interact with Instagram using local AI.

## 📋 Code of Conduct

- Be respectful and inclusive
- No harassment or discrimination
- Help each other learn and grow
- Focus on technical improvement

## 🚀 How to Contribute

### 1. Fork the Repository
```bash
git clone https://github.com/YOUR_USERNAME/instagram-ollama-bot.git
cd instagram-ollama-bot
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Make Your Changes
- Follow the existing code style
- Add comments for complex logic
- Test your changes

### 4. Commit with Clear Messages
```bash
git commit -m "feat: Add new personality type"
git commit -m "fix: Resolve response timeout"
git commit -m "docs: Update README"
```

### 5. Push and Create a Pull Request
```bash
git push origin feature/your-feature-name
```

## 🎭 Adding New Personalities

1. Edit `personalities.json`
2. Add a new entry with a unique name, description, and prompt
3. Test it: `node set-personality.js your-personality-name`
4. Document it in the PR

Example:
```json
"your_personality": {
  "description": "What this personality does",
  "prompt": "System prompt that defines the behavior..."
}
```

## 🐛 Bug Reports

Include:
- OS and Node.js version
- Steps to reproduce
- Expected vs actual behavior
- Error logs (without credentials!)
- Ollama model being used

## ✨ Feature Requests

Describe:
- What you want to add
- Why it's useful
- How it might work
- Any alternatives considered

## 🔒 Security

- Never commit `.env` files or credentials
- Sanitize error messages (no personal data)
- Review SECURITY.md before submitting PR
- Report vulnerabilities privately

## 📝 Documentation

- Update README.md for user-facing changes
- Update GUIA_RAPIDA.md for Spanish documentation
- Add comments to complex code
- Include examples where helpful

## 🧪 Testing

Before submitting:
```bash
# Test the bot works
npm start

# Check different personalities
node set-personality.js experto_tech
npm start

# Look for errors or warnings
```

## 📦 Commit Guidelines

Use conventional commits:
```
feat: Add feature
fix: Fix bug  
docs: Update documentation
refactor: Restructure code
test: Add tests
chore: Update dependencies
```

## 🎨 Code Style

- Use 2 spaces for indentation
- Use `const` for constants, `let` for variables
- Add JSDoc comments for functions
- Keep functions focused and small

Example:
```javascript
/**
 * Generate a response using Ollama
 * @param {string} message - The input message
 * @returns {Promise<string>} - The generated response
 */
async function generateResponse(message) {
  // Implementation
}
```

## 🚫 What Won't Be Accepted

❌ Features that spam or abuse Instagram  
❌ Code with hardcoded credentials  
❌ Commits without clear messages  
❌ Changes without documentation  
❌ Code that violates Instagram ToS  

## 📞 Questions?

Open an issue with the `question` label or start a discussion.

## 🙏 Thanks!

Every contribution makes this project better. Thank you for helping!

---

**Happy contributing!** 🎉
