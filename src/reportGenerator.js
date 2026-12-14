const fs = require('fs');
const path = require('path');

/**
 * Exports SSD Test Cases to a QMetry / Jira compatible CSV format.
 */
function exportToQMetryCsv(spec, outputPath) {
  const header = ['Test Case Key', 'Requirement ID', 'Summary', 'Type', 'Priority', 'Automated', 'Preconditions', 'Steps', 'Expected Result'];
  const rows = spec.testCases.map(tc => [
    tc.id,
    tc.requirementId,
    tc.title,
    tc.type,
    tc.priority,
    tc.automated ? 'Yes' : 'No',
    tc.preconditions || '',
    tc.steps.join(' | '),
    tc.expectedResult
  ]);

  const csvLines = [header, ...rows].map(row =>
    row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
  );

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, csvLines.join('\n'), 'utf-8');
  return outputPath;
}

/**
 * Generates an executive HTML Traceability Report for stakeholders and CI artifacts.
 */
function generateHtmlReport(spec, validationResult, outputPath) {
  const { metrics } = validationResult;
  const rowsHtml = spec.testCases.map(tc => `
    <tr>
      <td><strong>${tc.id}</strong></td>
      <td><span class="badge">${tc.requirementId}</span></td>
      <td>${tc.title}</td>
      <td>${tc.type}</td>
      <td>${tc.priority}</td>
      <td>${tc.automated ? '✅ Automated' : '📝 Manual'}</td>
    </tr>`).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>SSD QA Traceability Report — ${spec.module}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #e2e8f0; margin: 0; padding: 32px; }
    .container { max-width: 1000px; margin: 0 auto; }
    h1 { color: #38bdf8; margin-bottom: 4px; }
    .subtitle { color: #94a3b8; margin-bottom: 24px; }
    .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 16px; }
    .card .value { font-size: 28px; font-weight: 700; color: #38bdf8; }
    .card .label { font-size: 13px; color: #94a3b8; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; background: #1e293b; border-radius: 10px; overflow: hidden; }
    th, td { padding: 12px 14px; text-align: left; border-bottom: 1px solid #334155; font-size: 14px; }
    th { background: #0b1120; color: #38bdf8; }
    .badge { background: #0369a1; color: #e0f2fe; padding: 3px 8px; border-radius: 6px; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <h1>SSD QA Traceability Report</h1>
    <p class="subtitle">Module: ${spec.module} · Methodology: ${spec.methodology}</p>
    <div class="cards">
      <div class="card"><div class="value">${metrics.totalRequirements}</div><div class="label">Requirements</div></div>
      <div class="card"><div class="value">${metrics.totalTestCases}</div><div class="label">Test Cases</div></div>
      <div class="card"><div class="value">${metrics.coveragePercent}%</div><div class="label">REQ Coverage</div></div>
      <div class="card"><div class="value">${metrics.automatedCount}/${metrics.totalTestCases}</div><div class="label">Automated</div></div>
    </div>
    <table>
      <thead>
        <tr><th>TC ID</th><th>Requirement</th><th>Title</th><th>Type</th><th>Priority</th><th>Status</th></tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  </div>
</body>
</html>`;

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf-8');
  return outputPath;
}

module.exports = { exportToQMetryCsv, generateHtmlReport };
