const fs = require('fs');
const path = require('path');
const { validateSpec } = require('./validator');
const { exportToQMetryCsv, generateHtmlReport } = require('./reportGenerator');

const specPath = path.join(__dirname, '..', 'specs', 'credit_module.spec.json');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf-8'));

const result = validateSpec(spec);
if (!result.valid) {
  console.error('❌ SSD Quality Gate FAILED:', result.errors);
  process.exit(1);
}

const csvPath = path.join(__dirname, '..', 'reports', 'qmetry_export.csv');
const htmlPath = path.join(__dirname, '..', 'reports', 'ssd_traceability_report.html');

exportToQMetryCsv(spec, csvPath);
generateHtmlReport(spec, result, htmlPath);

console.log('✅ SSD Quality Gate PASSED:', result.metrics);
console.log('📄 QMetry CSV:', csvPath);
console.log('📊 HTML Report:', htmlPath);
