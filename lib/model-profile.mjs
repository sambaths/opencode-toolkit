// Persistent model profile shipped with the toolkit. These are selectors, not
// credentials or availability claims. Installation is offline and does not
// contact providers or configure failover.
export const DEFAULT_MODELS = Object.freeze({
  thinking: 'opencode-go/deepseek-v4.1-flash',
  coding: 'opencode-go/deepseek-v4.1-flash',
});

// Reserve thinking for planner and architect. Keep all assignments explicit:
// a tier selects a model, not permissions or authority to author a plan.
export const ROLE_TIERS = Object.freeze({
  'adversarial-tester': 'coding',
  architect: 'thinking',
  developer: 'coding',
  'frontend-designer': 'coding',
  manager: 'coding',
  moderator: 'coding',
  notetaker: 'coding',
  'performance-engineer': 'coding',
  planner: 'thinking',
  researcher: 'coding',
  'reverse-engineer': 'coding',
  reviewer: 'coding',
  'senior-developer': 'coding',
  'systems-engineer': 'coding',
  toolsmith: 'coding',
  'tracker-sync': 'coding',
  build: 'coding',
  'code-reviewer': 'coding',
  'security-reviewer': 'coding',
  'tdd-guide': 'coding',
  'build-error-resolver': 'coding',
  'e2e-runner': 'coding',
  'doc-updater': 'coding',
  'refactor-cleaner': 'coding',
  'go-reviewer': 'coding',
  'go-build-resolver': 'coding',
  'database-reviewer': 'coding',
  'cpp-reviewer': 'coding',
  'cpp-build-resolver': 'coding',
  'docs-lookup': 'coding',
  'harness-optimizer': 'coding',
  'java-reviewer': 'coding',
  'java-build-resolver': 'coding',
  'kotlin-reviewer': 'coding',
  'kotlin-build-resolver': 'coding',
  'loop-operator': 'coding',
  'php-reviewer': 'coding',
  'python-reviewer': 'coding',
  'rust-reviewer': 'coding',
  'rust-build-resolver': 'coding',
  plan: 'coding',
  general: 'coding',
  explore: 'coding',
});

export const BUILTIN_OVERRIDE_ROLES = Object.freeze(['plan', 'general', 'explore']);

// provider/model with an optional #variant. Model IDs may contain additional
// slash-separated segments (for example an aggregator prefix), but empty
// segments, whitespace, malformed variants, and URLs are rejected.
const MODEL_SELECTOR = /^[A-Za-z0-9][A-Za-z0-9._-]*\/(?:[A-Za-z0-9][A-Za-z0-9._:@-]*\/)*[A-Za-z0-9][A-Za-z0-9._:@-]*(?:#[A-Za-z0-9][A-Za-z0-9._-]*)?$/;

export function assertModelSelector(value, label = 'model') {
  if (typeof value !== 'string' || !value.trim() || value !== value.trim() || !MODEL_SELECTOR.test(value)) {
    throw new Error(`Invalid ${label} selector: expected provider/model with optional #variant`);
  }
  return value;
}
