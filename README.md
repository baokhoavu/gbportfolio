# Gbportfolio - Modern React Portfolio

A modern, secure, and performant one-page portfolio built with cutting-edge web technologies. Features comprehensive security scanning, automated CI/CD pipelines, and enterprise-grade development practices.

## Architecture

This project implements a modern web development stack with security and performance at its core. I chose React 18 with hooks and concurrent features for the frontend framework. Vite handles the build process for lightning-fast development and optimized production builds. For styling, I went with Tailwind CSS for its utility-first approach and responsive design capabilities. Content is managed through MDX, which lets me write rich content using React components. Security is a big focus here, with comprehensive scanning using CodeQL, dependency audits, and runtime protection. Testing is done with Vitest for fast and reliable unit and integration tests. Code quality is maintained with Biome for ultra-fast linting, formatting, and analysis. Finally, deployment is handled through Vercel or Netlify with automated security checks and performance monitoring.

- Modern UI: Tailwind CSS with dark mode and smooth animations
- Responsive: Mobile-first design with perfect cross-device compatibility
- SEO Optimized: Meta tags, structured data, and performance monitoring
- Accessible: WCAG compliant with proper ARIA labels and keyboard navigation

- PWA Enhancement: Added service worker generation and web manifest for offline capability
- Automated CI/CD: GitHub Actions pipeline with security gates and dependency reviews
- Security Hardening: Enterprise-grade vulnerability scanning and security with vulnerability scanning, CodeQL analysis, and secret detection
- Environment Security: Centralized configuration with VITE_ prefixed variables
- Audit Compliance: Zero vulnerabilities across all security scans
- Deployment Automation: Vercel/Netlify integration with security validation, unit, and integration testing

### Automated Security Scanning
- Dependency Audits: Daily vulnerability scanning with audit-ci
- Code Analysis: CodeQL static analysis for vulnerability detection
- Secret Detection: Gitleaks integration for credential scanning
- Build Security: Pre-deployment security validation

### Runtime Security
- Content Security Policy: Strict CSP headers preventing XSS attacks
- Security Headers: HSTS, X-Frame-Options, X-Content-Type-Options
- HTTPS Enforcement: Automatic HTTPS redirects and secure connections
- Input Validation: Comprehensive input sanitization and validation

### Development Security
- Pre-commit Hooks: Automated security checks before commits
- Environment Validation: Secure environment variable handling
- Dependency Monitoring: Automated updates via Dependabot

For detailed security information, check out our Security Policy.

## Quick Start

### Prerequisites

You'll need Node.js 18+ and npm installed, plus Git for version control.

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/baokhoavu/Gbportfolio.git
   cd Gbportfolio
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start development server
   ```bash
   npm run dev
   ```

4. Open your browser
   Navigate to `http://${process.env.VITE_DEV_HOST || 'localhost'}:${process.env.VITE_DEV_PORT || '5173'}` (configurable via .env)

### Build for Production

```bash
# Build with security checks
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
Gbportfolio/
├── .github/                    # GitHub Actions and configurations
│   ├── workflows/             # CI/CD pipelines
│   ├── dependabot.yml         # Automated dependency updates
│   └── codeql-config.yml      # CodeQL analysis configuration
├── scripts/                   # Build and utility scripts
│   ├── security-check.js      # Custom security analysis
│   ├── vercel-security-check.js # Vercel deployment security
│   └── security-dashboard.js  # Security monitoring dashboard
├── src/                       # Source code
│   ├── components/            # Reusable React components
│   ├── pages/                 # Page components
│   ├── styles/                # Global styles and Tailwind config
│   ├── data/                  # Static data and content
│   ├── hooks/                 # Custom React hooks
│   └── utils/                 # Utility functions
├── content/                   # MDX content files
├── public/                    # Static assets
├── config/                    # Site configuration
├── .env.example              # Environment variables template
├── biome.json                # Code quality configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── vite.config.js            # Vite build configuration
├── vercel.json               # Vercel deployment configuration
└── security.config.json      # Security settings
```

## Development & Quality

### Available Scripts

```bash
# Core
npm run dev          # Start development server
npm run build        # Build for production with security checks
npm run preview      # Preview production build

# Quality & Testing
npm run lint         # Run Biome linter
npm run lint:fix     # Fix linting issues automatically
npm run format       # Format code with Biome
npm run test         # Run tests in watch mode
npm run test:run     # Run tests once
npm run test:ui      # Run tests with UI
npm run test:security # Run tests with security validation

# Security
npm run security:audit      # Run dependency vulnerability scan
npm run security:check      # Run comprehensive security checks
npm run security:dashboard  # Generate security status dashboard
```

### Code Quality & Testing

## Monitoring

- Performance: Core Web Vitals tracking, bundle size analysis, runtime metrics
- Security: Automated vulnerability scanning, security dashboard, incident response
- Errors: Client-side error monitoring, build failure notifications, deployment tracking

### Troubleshooting

**Build fails with security errors**
```bash
npm run security:dashboard
npm run lint:fix
```

**Development server won't start**
```bash
rm -rf node_modules .vite
npm install
npm run dev
```

**Styling issues**
```bash
npm run build
```

For support: Documentation, Issue Tracker, Discussions, Security Issues.

## Deployment

### Vercel (Recommended)
Import your GitHub repo to Vercel. Build settings auto-detect. Set environment variables from .env.example. Deploys automatically on main branch pushes with security checks.

### Netlify
Build Command: `npm run build`, Publish Directory: `dist`. Configure environment variables in dashboard.

### Manual
Run `npm run build` and deploy the `dist/` folder to your hosting provider (AWS S3, Firebase, etc.).

## Configuration

Edit `config/index.js` for site metadata, social links, themes, and SEO. Create `.env` from `.env.example` for URLs, ports, and external resources. Content managed via MDX files in `content/` directory.

## Contributing

I welcome contributions! Fork the repo, create a feature branch, make changes, run `npm run lint && npm run test && npm run security:check`, commit with conventional style (feat:, fix:, etc.), and submit a PR. Follow Biome code style, write tests for new features, and ensure security checks pass.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

Built with modern web technologies. Inspired by the original Gatsby portfolio starter. Then semi configured to utilize now NextJs and on Vercel. Security practices following OWASP guidelines. Performance optimizations based on web.dev recommendations.

---

Made using React, Vite, and modern web standards
