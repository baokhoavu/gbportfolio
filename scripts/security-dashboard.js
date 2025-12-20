#!/usr/bin/env node

/**
 * Security Dashboard Generator
 * Generates a comprehensive security status report
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class SecurityDashboard {
  constructor() {
    this.reports = {};
  }

  async generateDashboard() {
    console.log('🔍 Generating Security Dashboard...\n');

    // Gather all security reports
    await this.gatherReports();

    // Generate HTML dashboard
    const html = this.generateHTML();

    // Write dashboard
    const dashboardPath = path.join(process.cwd(), 'security-dashboard.html');
    fs.writeFileSync(dashboardPath, html);

    console.log(`✅ Security dashboard generated: ${dashboardPath}`);
    console.log(`🌐 Open in browser: file://${dashboardPath}`);

    return dashboardPath;
  }

  async gatherReports() {
    // Security audit report
    this.reports.audit = this.getAuditReport();

    // Custom security check report
    this.reports.custom = this.getCustomSecurityReport();

    // Vercel security report
    this.reports.vercel = this.getVercelSecurityReport();

    // Dependency analysis
    this.reports.dependencies = await this.getDependencyAnalysis();

    // Code quality metrics
    this.reports.codeQuality = this.getCodeQualityMetrics();
  }

  getAuditReport() {
    try {
      const auditPath = path.join(process.cwd(), 'audit-results.json');
      if (fs.existsSync(auditPath)) {
        return JSON.parse(fs.readFileSync(auditPath, 'utf8'));
      }
    } catch (error) {
      console.warn('Could not read audit report:', error.message);
    }
    return { metadata: { vulnerabilities: { critical: 0, high: 0, moderate: 0, low: 0 } } };
  }

  getCustomSecurityReport() {
    try {
      const reportPath = path.join(process.cwd(), 'security-report.json');
      if (fs.existsSync(reportPath)) {
        return JSON.parse(fs.readFileSync(reportPath, 'utf8'));
      }
    } catch (error) {
      console.warn('Could not read custom security report:', error.message);
    }
    return { summary: { issues: 0, warnings: 0, total: 0 }, issues: [], warnings: [] };
  }

  getVercelSecurityReport() {
    try {
      const reportPath = path.join(process.cwd(), 'vercel-security-report.json');
      if (fs.existsSync(reportPath)) {
        return JSON.parse(fs.readFileSync(reportPath, 'utf8'));
      }
    } catch (error) {
      console.warn('Could not read Vercel security report:', error.message);
    }
    return { summary: { errors: 0, warnings: 0, passed: true }, errors: [], warnings: [] };
  }

  async getDependencyAnalysis() {
    const analysis = {
      total: 0,
      dev: 0,
      prod: 0,
      licenses: {},
      outdated: []
    };

    try {
      const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

      // Count dependencies
      analysis.prod = Object.keys(packageJson.dependencies || {}).length;
      analysis.dev = Object.keys(packageJson.devDependencies || {}).length;
      analysis.total = analysis.prod + analysis.dev;

      // Check for outdated packages
      try {
        const outdatedOutput = execSync('npm outdated --json', { encoding: 'utf8' });
        const outdated = JSON.parse(outdatedOutput);
        analysis.outdated = Object.keys(outdated);
      } catch (error) {
        // npm outdated exits with code 1 when packages are outdated
      }

    } catch (error) {
      console.warn('Could not analyze dependencies:', error.message);
    }

    return analysis;
  }

  getCodeQualityMetrics() {
    const metrics = {
      files: 0,
      lines: 0,
      functions: 0,
      complexity: 0
    };

    try {
      const srcDir = path.join(process.cwd(), 'src');
      if (fs.existsSync(srcDir)) {
        metrics.files = this.countFiles(srcDir, /\.(js|jsx|ts|tsx)$/);
        metrics.lines = this.countLines(srcDir);
      }
    } catch (error) {
      console.warn('Could not calculate code metrics:', error.message);
    }

    return metrics;
  }

  countFiles(dir, pattern) {
    let count = 0;

    function scan(currentDir) {
      const items = fs.readdirSync(currentDir);

      items.forEach(item => {
        const fullPath = path.join(currentDir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory() && !item.startsWith('.')) {
          scan(fullPath);
        } else if (pattern.test(item)) {
          count++;
        }
      });
    }

    scan(dir);
    return count;
  }

  countLines(dir) {
    let lines = 0;

    function scan(currentDir) {
      const items = fs.readdirSync(currentDir);

      items.forEach(item => {
        const fullPath = path.join(currentDir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory() && !item.startsWith('.')) {
          scan(fullPath);
        } else if (/\.(js|jsx|ts|tsx)$/.test(item)) {
          const content = fs.readFileSync(fullPath, 'utf8');
          lines += content.split('\n').length;
        }
      });
    }

    scan(dir);
    return lines;
  }

  generateHTML() {
    const vuln = this.reports.audit.metadata.vulnerabilities;
    const custom = this.reports.custom.summary;
    const vercel = this.reports.vercel.summary;
    const deps = this.reports.dependencies;
    const code = this.reports.codeQuality;

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Security Dashboard - Gbportfolio</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .dashboard { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        .card { background: white; border-radius: 8px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .card h3 { margin-bottom: 15px; color: #666; border-bottom: 2px solid #eee; padding-bottom: 10px; }
        .metric { display: flex; justify-content: space-between; margin-bottom: 10px; }
        .metric-label { font-weight: 500; }
        .metric-value { font-weight: bold; }
        .status { padding: 5px 10px; border-radius: 4px; font-size: 0.9em; font-weight: bold; }
        .status-good { background: #d4edda; color: #155724; }
        .status-warning { background: #fff3cd; color: #856404; }
        .status-danger { background: #f8d7da; color: #721c24; }
        .issues-list { margin-top: 15px; }
        .issue { padding: 8px; margin-bottom: 5px; border-radius: 4px; font-size: 0.9em; }
        .issue-high { background: #f8d7da; border-left: 4px solid #dc3545; }
        .issue-medium { background: #fff3cd; border-left: 4px solid #ffc107; }
        .issue-low { background: #d1ecf1; border-left: 4px solid #17a2b8; }
        .timestamp { text-align: center; margin-top: 30px; color: #666; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔒 Security Dashboard</h1>
            <p>Gbportfolio Security Status Report</p>
        </div>

        <div class="dashboard">
            <div class="card">
                <h3>🚨 Vulnerabilities</h3>
                <div class="metric">
                    <span class="metric-label">Critical:</span>
                    <span class="metric-value status ${vuln.critical > 0 ? 'status-danger' : 'status-good'}">${vuln.critical}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">High:</span>
                    <span class="metric-value status ${vuln.high > 0 ? 'status-danger' : 'status-good'}">${vuln.high}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Moderate:</span>
                    <span class="metric-value status ${vuln.moderate > 0 ? 'status-warning' : 'status-good'}">${vuln.moderate}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Low:</span>
                    <span class="metric-value status ${vuln.low > 0 ? 'status-warning' : 'status-good'}">${vuln.low}</span>
                </div>
            </div>

            <div class="card">
                <h3>🔍 Custom Security Checks</h3>
                <div class="metric">
                    <span class="metric-label">Issues:</span>
                    <span class="metric-value status ${custom.issues > 0 ? 'status-danger' : 'status-good'}">${custom.issues}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Warnings:</span>
                    <span class="metric-value status ${custom.warnings > 0 ? 'status-warning' : 'status-good'}">${custom.warnings}</span>
                </div>
                <div class="issues-list">
                    ${custom.issues.map(issue => `<div class="issue issue-${issue.severity}">${issue.message}</div>`).join('')}
                </div>
            </div>

            <div class="card">
                <h3>🚀 Vercel Deployment</h3>
                <div class="metric">
                    <span class="metric-label">Status:</span>
                    <span class="metric-value status ${vercel.passed ? 'status-good' : 'status-danger'}">${vercel.passed ? 'PASSED' : 'FAILED'}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Errors:</span>
                    <span class="metric-value status ${vercel.errors > 0 ? 'status-danger' : 'status-good'}">${vercel.errors}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Warnings:</span>
                    <span class="metric-value status ${vercel.warnings > 0 ? 'status-warning' : 'status-good'}">${vercel.warnings}</span>
                </div>
            </div>

            <div class="card">
                <h3>📦 Dependencies</h3>
                <div class="metric">
                    <span class="metric-label">Total:</span>
                    <span class="metric-value">${deps.total}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Production:</span>
                    <span class="metric-value">${deps.prod}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Development:</span>
                    <span class="metric-value">${deps.dev}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Outdated:</span>
                    <span class="metric-value status ${deps.outdated.length > 0 ? 'status-warning' : 'status-good'}">${deps.outdated.length}</span>
                </div>
            </div>

            <div class="card">
                <h3>💻 Code Quality</h3>
                <div class="metric">
                    <span class="metric-label">Files:</span>
                    <span class="metric-value">${code.files}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Lines of Code:</span>
                    <span class="metric-value">${code.lines.toLocaleString()}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Avg Lines/File:</span>
                    <span class="metric-value">${Math.round(code.lines / code.files) || 0}</span>
                </div>
            </div>

            <div class="card">
                <h3>🔧 Security Recommendations</h3>
                <ul style="font-size: 0.9em; line-height: 1.6;">
                    ${this.generateRecommendations().map(rec => `<li>${rec}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="timestamp">
            Generated on ${new Date().toLocaleString()}
        </div>
    </div>
</body>
</html>`;
  }

  generateRecommendations() {
    const recommendations = [];
    const vuln = this.reports.audit.metadata.vulnerabilities;
    const custom = this.reports.custom.summary;
    const deps = this.reports.dependencies;

    if (vuln.critical > 0 || vuln.high > 0) {
      recommendations.push('🚨 Address critical/high security vulnerabilities immediately');
    }

    if (custom.issues > 0) {
      recommendations.push('🔧 Fix security issues found in custom checks');
    }

    if (deps.outdated.length > 0) {
      recommendations.push('📦 Update outdated dependencies');
    }

    if (recommendations.length === 0) {
      recommendations.push('✅ All security checks passed - keep monitoring!');
    }

    return recommendations;
  }
}

// Run dashboard generation if executed directly
if (require.main === module) {
  const dashboard = new SecurityDashboard();
  dashboard.generateDashboard().catch(console.error);
}

module.exports = SecurityDashboard;