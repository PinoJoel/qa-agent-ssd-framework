const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { validateSpec } = require('../src/validator');
const { exportToQMetryCsv, generateHtmlReport } = require('../src/reportGenerator');

const specPath = path.join(__dirname, '..', 'specs', 'credit_module.spec.json');
const baseSpec = JSON.parse(fs.readFileSync(specPath, 'utf-8'));

test.describe('SSD QA Framework — Quality Gates & Artifact Generation', () => {
  test('SSD-01 - Should pass all quality gates for valid credit module spec', () => {
    const result = validateSpec(baseSpec);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.metrics.coveragePercent).toBe(100);
    expect(result.metrics.totalTestCases).toBe(4);
  });

  test('SSD-02 - Should fail quality gate when a test case references an unknown requirement (Orphan TC)', () => {
    const invalidSpec = structuredClone(baseSpec);
    invalidSpec.testCases[0].requirementId = 'REQ-999';

    const result = validateSpec(invalidSpec);
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('Orphan test case'))).toBe(true);
  });

  test('SSD-03 - Should fail quality gate on duplicate test case IDs', () => {
    const dupSpec = structuredClone(baseSpec);
    dupSpec.testCases[1].id = dupSpec.testCases[0].id;

    const result = validateSpec(dupSpec);
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('Duplicate test case id'))).toBe(true);
  });

  test('SSD-04 - Should export valid QMetry/Jira CSV artifact', () => {
    const csvOut = path.join(__dirname, '..', 'reports', 'test_qmetry_export.csv');
    exportToQMetryCsv(baseSpec, csvOut);

    expect(fs.existsSync(csvOut)).toBe(true);
    const content = fs.readFileSync(csvOut, 'utf-8');
    expect(content).toContain('"Test Case Key","Requirement ID","Summary"');
    expect(content).toContain('"TC-001","REQ-001"');
  });

  test('SSD-05 - Should generate executive HTML Traceability Report', () => {
    const htmlOut = path.join(__dirname, '..', 'reports', 'ssd_traceability_report.html');
    const result = validateSpec(baseSpec);
    generateHtmlReport(baseSpec, result, htmlOut);

    expect(fs.existsSync(htmlOut)).toBe(true);
    const html = fs.readFileSync(htmlOut, 'utf-8');
    expect(html).toContain('SSD QA Traceability Report');
    expect(html).toContain('100%');
    expect(html).toContain('TC-004');
  });
});
