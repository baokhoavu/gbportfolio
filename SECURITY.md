# Security Policy

## Supported Versions

We actively support the following versions with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 2.0.x   | :white_check_mark: |
| 1.0.x   | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability, please report it to us as follows:

### Contact
- **Email**: security@gbportfolio.dev
- **GitHub Security Advisories**: [Report here](https://github.com/baokhoavu/Gbportfolio/security/advisories/new)

### What to Include
Please include the following information in your report:
- A clear description of the vulnerability
- Steps to reproduce the issue
- Potential impact and severity
- Any suggested fixes or mitigations

### Response Timeline
- **Initial Response**: Within 24 hours
- **Vulnerability Assessment**: Within 72 hours
- **Fix Development**: Within 1-2 weeks for critical issues
- **Public Disclosure**: After fix is deployed and tested

## Security Measures

### Code Security
- Automated dependency vulnerability scanning
- CodeQL static analysis
- ESLint security rules
- Pre-commit security checks

### Infrastructure Security
- HTTPS enforcement
- Content Security Policy (CSP)
- Security headers (HSTS, X-Frame-Options, etc.)
- Regular security audits

### Dependency Management
- Automated dependency updates via Dependabot
- License compliance checking
- Vulnerability monitoring

### Access Control
- Branch protection rules
- Required reviews for security-related changes
- Secret scanning and prevention

## Security Best Practices

### For Contributors
1. Never commit sensitive information (API keys, passwords, etc.)
2. Use environment variables for configuration
3. Run security checks before pushing code
4. Keep dependencies updated
5. Follow secure coding practices

### For Users
1. Keep your deployment environment secure
2. Regularly update dependencies
3. Monitor for security advisories
4. Use HTTPS in production
5. Implement proper access controls

## Security Updates

Security updates will be released as patch versions and documented in:
- [Changelog](CHANGELOG.md)
- [GitHub Security Advisories](https://github.com/baokhoavu/Gbportfolio/security/advisories)
- [Release Notes](https://github.com/baokhoavu/Gbportfolio/releases)

## Contact

For security-related questions or concerns:
- **Security Team**: security@gbportfolio.dev
- **General Support**: support@gbportfolio.dev