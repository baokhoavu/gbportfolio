#!/usr/bin/env node

/**
 * Vercel Pre-deployment Security Check
 * This script runs security checks before Vercel deployment
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class VercelSecurityChecker {
  constructor() {
    this.errors = [];
    this.warnings = [];
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] VERCEL-${type.toUpperCase()}: ${message}`);
  }

  checkEnvironmentVariables() {
    this.log('Checking environment variables for security...');

    const envVars = process.env;
    const sensitivePatterns = [
      /password/i,
      /secret/i,
      /key/i,
      /token/i,
      /credential/i
    ];

    Object.keys(envVars).forEach(key => {
      // Check for sensitive variable names
      sensitivePatterns.forEach(pattern => {
        if (pattern.test(key)) {
          this.warnings.push({
            type: 'environment',
            severity: 'medium',
            message: `Potentially sensitive environment variable detected: ${key}`
          });
        }
      });

      // Check for hardcoded secrets in values
      const value = envVars[key];
      if (value && typeof value === 'string') {
        if (value.includes('http://') && !value.includes('localhost')) {
          this.warnings.push({
            type: 'environment',
            severity: 'low',
            message: `HTTP URL detected in ${key}, consider using HTTPS`
          });
        }
      }
    });
  }

  checkBuildOutput() {
    this.log('Checking build output for security issues...');

    const distDir = path.join(process.cwd(), 'dist');
    if (!fs.existsSync(distDir)) {
      this.errors.push({
        type: 'build',
        severity: 'high',
        message: 'Build output directory not found'
      });
      return;
    }

    // Check for source maps in production
    const sourceMaps = this.findFiles(distDir, /\.map$/);
    if (sourceMaps.length > 0) {
      this.warnings.push({
        type: 'build',
        severity: 'medium',
        message: `Source maps found in production build: ${sourceMaps.join(', ')}`
      });
    }

    // Check for console statements
    const jsFiles = this.findFiles(distDir, /\.js$/);
    jsFiles.forEach(file => {
      const content = fs.readFileSync(file, 'utf8');
      if (content.includes('console.')) {
        this.warnings.push({
          type: 'build',
          severity: 'low',
          message: `Console statements found in production build: ${path.basename(file)}`
        });
      }
    });
  }

  checkVercelConfig() {
    this.log('Validating Vercel configuration...');

    const vercelConfigPath = path.join(process.cwd(), 'vercel.json');
    if (!fs.existsSync(vercelConfigPath)) {
      this.warnings.push({
        type: 'config',
        severity: 'low',
        message: 'vercel.json not found'
      });
      return;
    }

    try {
      const config = JSON.parse(fs.readFileSync(vercelConfigPath, 'utf8'));

      // Check for security headers
      const hasSecurityHeaders = config.headers && config.headers.some(header =>
        header.headers && header.headers.some(h =>
          ['X-Frame-Options', 'X-Content-Type-Options', 'Content-Security-Policy'].includes(h.key)
        )
      );

      if (!hasSecurityHeaders) {
        this.warnings.push({
          type: 'config',
          severity: 'medium',
          message: 'Security headers not configured in vercel.json'
        });
      }

      // Check for HTTPS redirects
      const hasHttpsRedirects = config.redirects && config.redirects.some(redirect =>
        redirect.source && redirect.source.startsWith('http://')
      );

      if (hasHttpsRedirects) {
        this.warnings.push({
          type: 'config',
          severity: 'low',
          message: 'HTTP to HTTPS redirects configured'
        });
      }

    } catch (error) {
      this.errors.push({
        type: 'config',
        severity: 'high',
        message: `Invalid vercel.json: ${error.message}`
      });
    }
  }

  checkDependencies() {
    this.log('Checking dependencies for security issues...');

    try {
      const auditOutput = execSync('npm audit --audit-level high --json', {
        encoding: 'utf8',
        stdio: 'pipe'
      });

      const auditResult = JSON.parse(auditOutput);

      if (auditResult.metadata.vulnerabilities.critical > 0 ||
          auditResult.metadata.vulnerabilities.high > 0) {
        this.errors.push({
          type: 'dependencies',
          severity: 'high',
          message: `Critical/high vulnerabilities found: ${auditResult.metadata.vulnerabilities.critical} critical, ${auditResult.metadata.vulnerabilities.high} high`
        });
      } else if (auditResult.metadata.vulnerabilities.moderate > 0) {
        this.warnings.push({
          type: 'dependencies',
          severity: 'medium',
          message: `Moderate vulnerabilities found: ${auditResult.metadata.vulnerabilities.moderate}`
        });
      }

    } catch (error) {
      // npm audit exits with code 1 when vulnerabilities are found
      if (error.stdout) {
        try {
          const auditResult = JSON.parse(error.stdout);
          if (auditResult.metadata.vulnerabilities.critical > 0 ||
              auditResult.metadata.vulnerabilities.high > 0) {
            this.errors.push({
              type: 'dependencies',
              severity: 'high',
              message: `Security vulnerabilities detected in dependencies`
            });
          }
        } catch (parseError) {
          this.errors.push({
            type: 'dependencies',
            severity: 'high',
            message: 'Failed to parse npm audit output'
          });
        }
      }
    }
  }

  findFiles(dir, pattern) {
    const files = [];

    function scan(currentDir) {
      const items = fs.readdirSync(currentDir);

      items.forEach(item => {
        const fullPath = path.join(currentDir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          scan(fullPath);
        } else if (pattern.test(item)) {
          files.push(fullPath);
        }
      });
    }

    scan(dir);
    return files;
  }

  generateReport() {
    const report = {
      timestamp: new Date().toISOString(),
      environment: process.env.VERCEL_ENV || 'unknown',
      deployment: {
        url: process.env.VERCEL_URL || 'unknown',
        gitCommitSha: process.env.VERCEL_GIT_COMMIT_SHA || 'unknown'
      },
      summary: {
        errors: this.errors.length,
        warnings: this.warnings.length,
        passed: this.errors.length === 0
      },
      errors: this.errors,
      warnings: this.warnings
    };

    const reportPath = path.join(process.cwd(), 'vercel-security-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

    return report;
  }

  run() {
    this.log('Starting Vercel pre-deployment security checks...');

    this.checkEnvironmentVariables();
    this.checkBuildOutput();
    this.checkVercelConfig();
    this.checkDependencies();

    const report = this.generateReport();

    this.log(`Security check completed. Errors: ${report.summary.errors}, Warnings: ${report.summary.warnings}`);

    if (report.summary.errors > 0) {
      this.log('❌ Security check failed - deployment blocked', 'error');
      process.exit(1);
    } else {
      this.log('✅ Security check passed - deployment allowed', 'success');
    }

    return report;
  }
}

// Run checks if this script is executed directly
if (require.main === module) {
  const checker = new VercelSecurityChecker();
  checker.run();
}

module.exports = VercelSecurityChecker;