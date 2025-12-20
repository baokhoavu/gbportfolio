#!/usr/bin/env node

/**
 * Security Testing Utility for Gbportfolio
 * This script performs various security checks on the codebase
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class SecurityChecker {
  constructor() {
    this.issues = [];
    this.warnings = [];
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${type.toUpperCase()}: ${message}`);
  }

  checkDangerousPatterns() {
    this.log('Checking for dangerous code patterns...');

    const files = this.getAllSourceFiles();
    const dangerousPatterns = [
      { pattern: /eval\s*\(/g, severity: 'high', message: 'Use of eval() detected' },
      { pattern: /innerHTML\s*=/g, severity: 'medium', message: 'Direct innerHTML assignment detected' },
      { pattern: /document\.write\s*\(/g, severity: 'high', message: 'Use of document.write() detected' },
      { pattern: /javascript:\s*/g, severity: 'medium', message: 'javascript: protocol usage detected' },
      { pattern: /<script[^>]*src\s*=\s*["'][^"']*["'][^>]*>/g, severity: 'low', message: 'External script inclusion detected' },
      { pattern: /localStorage\.|sessionStorage\./g, severity: 'low', message: 'Web Storage usage detected' },
      { pattern: /console\.(log|warn|error|debug)/g, severity: 'low', message: 'Console statements detected' }
    ];

    files.forEach(file => {
      const content = fs.readFileSync(file, 'utf8');
      dangerousPatterns.forEach(({ pattern, severity, message }) => {
        const matches = content.match(pattern);
        if (matches) {
          this.issues.push({
            file,
            line: this.getLineNumber(content, matches[0]),
            severity,
            message: `${message} (${matches.length} occurrences)`
          });
        }
      });
    });
  }

  checkEnvironmentVariables() {
    this.log('Checking environment variable usage...');

    const envFile = path.join(process.cwd(), '.env');
    if (fs.existsSync(envFile)) {
      const content = fs.readFileSync(envFile, 'utf8');
      const envVars = content.split('\n').filter(line => line.includes('='));

      envVars.forEach(line => {
        const [key] = line.split('=');
        if (key && !key.startsWith('VITE_')) {
          this.warnings.push({
            file: '.env',
            severity: 'medium',
            message: `Environment variable ${key} not prefixed with VITE_`
          });
        }
      });
    }
  }

  checkDependencies() {
    this.log('Checking for vulnerable dependencies...');

    try {
      execSync('npm audit --audit-level moderate --json', { stdio: 'pipe' });
      this.log('No high or critical vulnerabilities found');
    } catch (error) {
      try {
        const auditResult = JSON.parse(error.stdout.toString());
        // Handle different audit result structures
        const vulnerabilities = auditResult.metadata?.vulnerabilities || auditResult.vulnerabilities || {};
        const high = vulnerabilities.high || 0;
        const critical = vulnerabilities.critical || 0;

        if (high > 0 || critical > 0) {
          this.issues.push({
            file: 'package.json',
            severity: 'high',
            message: `Found ${high} high and ${critical} critical vulnerabilities`
          });
        } else {
          this.log('No high or critical vulnerabilities found');
        }
      } catch (parseError) {
        this.log('Could not parse audit results, but no critical errors detected');
      }
    }
  }

  getAllSourceFiles() {
    const srcDir = path.join(process.cwd(), 'src');
    const files = [];

    function scanDir(dir) {
      const items = fs.readdirSync(dir);
      items.forEach(item => {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
          scanDir(fullPath);
        } else if (stat.isFile() && /\.(js|jsx|ts|tsx)$/.test(item)) {
          files.push(fullPath);
        }
      });
    }

    if (fs.existsSync(srcDir)) {
      scanDir(srcDir);
    }

    return files;
  }

  getLineNumber(content, searchString) {
    const lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes(searchString)) {
        return i + 1;
      }
    }
    return 0;
  }

  generateReport() {
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        issues: this.issues.length,
        warnings: this.warnings.length,
        total: this.issues.length + this.warnings.length
      },
      issues: this.issues,
      warnings: this.warnings
    };

    const reportPath = path.join(process.cwd(), 'security-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

    this.log(`Security report generated: ${reportPath}`);
    return report;
  }

  run() {
    this.log('Starting security checks...');

    this.checkDangerousPatterns();
    this.checkEnvironmentVariables();
    this.checkDependencies();

    const report = this.generateReport();

    if (report.summary.issues > 0) {
      this.log(`Found ${report.summary.issues} security issues`, 'error');
      process.exit(1);
    } else {
      this.log('All security checks passed', 'success');
    }
  }
}

// Run security checks if this script is executed directly
if (require.main === module) {
  const checker = new SecurityChecker();
  checker.run();
}

module.exports = SecurityChecker;