# Security Policy

## ⚠️ Important Security Notice

Instagram CLI and this bot are **unofficial** tools and not affiliated with Meta/Instagram. Using them may violate Instagram's Terms of Service. **Use at your own risk.**

## Responsible Disclosure

If you discover a security vulnerability, please email [your-email] instead of using the issue tracker. Do not disclose the vulnerability publicly until it has been addressed.

## Security Best Practices

### For Users:

1. **Never commit your `.env` file** - It contains your Instagram credentials and Ollama configuration
2. **Keep your credentials private** - Don't share your `.env` file or Instagram session
3. **Use strong passwords** - For your Instagram account
4. **Review the code** - Before using any bot, understand what it does
5. **Update regularly** - Keep dependencies updated with `npm audit fix`

### For Contributors:

1. **Don't add hardcoded credentials** - All sensitive data should be in `.env`
2. **Sanitize logs** - Remove personal data from error messages
3. **Validate inputs** - Prevent injection attacks
4. **Use environment variables** - For all configuration
5. **Document security implications** - Of new features

## Known Risks

1. **Account Ban**: Instagram may detect and ban accounts using unofficial clients
2. **Privacy**: Be careful with user data in messages
3. **API Changes**: Instagram frequently updates their API
4. **Rate Limiting**: Instagram has strict rate limits for automation
5. **Terms of Service**: Using this violates Instagram's ToS

## Dependencies

We use `axios` for HTTP requests. Keep it updated:

```bash
npm audit
npm audit fix
npm update
```

## What Not To Do

❌ Don't share your `.env` file  
❌ Don't hardcode credentials  
❌ Don't spam or abuse Instagram's API  
❌ Don't use this to harass people  
❌ Don't commit `node_modules` or logs  
❌ Don't ignore security warnings  

## Reporting Issues

Found a vulnerability? Contact us privately before disclosing publicly.

---

**Last Updated:** February 20, 2026
