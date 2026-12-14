/**
 * SSD Quality Gate Validator
 * Ensures every QA specification meets traceability, structure and completeness standards.
 */
function validateSpec(spec) {
  const errors = [];

  if (!spec || typeof spec !== 'object') {
    return { valid: false, errors: ['Specification must be a valid JSON object'] };
  }
  if (!spec.module) errors.push('Missing required field: module');
  if (!Array.isArray(spec.requirements) || spec.requirements.length === 0) {
    errors.push('Specification must include at least one requirement');
  }
  if (!Array.isArray(spec.testCases) || spec.testCases.length === 0) {
    errors.push('Specification must include at least one test case');
  }

  const reqIds = new Set((spec.requirements || []).map(r => r.id));
  const seenTcIds = new Set();

  for (const tc of spec.testCases || []) {
    if (!tc.id) {
      errors.push('Test case is missing id');
    } else if (seenTcIds.has(tc.id)) {
      errors.push(`Duplicate test case id: ${tc.id}`);
    } else {
      seenTcIds.add(tc.id);
    }

    if (!reqIds.has(tc.requirementId)) {
      errors.push(`Orphan test case ${tc.id}: requirementId "${tc.requirementId}" not found`);
    }
    if (!Array.isArray(tc.steps) || tc.steps.length === 0) {
      errors.push(`Test case ${tc.id} must have at least one step`);
    }
    if (!tc.expectedResult) {
      errors.push(`Test case ${tc.id} is missing expectedResult`);
    }
  }

  const coveredReqs = new Set((spec.testCases || []).map(tc => tc.requirementId));
  const uncoveredReqs = [...reqIds].filter(id => !coveredReqs.has(id));
  if (uncoveredReqs.length > 0) {
    errors.push(`Uncovered requirements: ${uncoveredReqs.join(', ')}`);
  }

  return {
    valid: errors.length === 0,
    errors,
    metrics: {
      totalRequirements: reqIds.size,
      totalTestCases: seenTcIds.size,
      automatedCount: (spec.testCases || []).filter(tc => tc.automated).length,
      coveragePercent: reqIds.size ? Math.round((coveredReqs.size / reqIds.size) * 100) : 0
    }
  };
}

module.exports = { validateSpec };
