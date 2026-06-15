// Barrel exports for @nexus/validation

// Export types.js members explicitly to avoid re-exporting FieldBuilder,
// which is superseded by the concrete FieldBuilder class in validator.js.
export {
  type ValidationError,
  type ValidationResult,
  type ValidatorOptions,
  type RuleFunction,
  type ValidationRule,
  type ValidationContext,
  type FieldSchema,
  type SchemaDefinition,
  DEFAULT_MESSAGES,
  interpolateMessage,
} from "./types.js";
export * from "./validator.js";
export * from "./sanitizer.js";

// Export string-rules members explicitly to avoid re-exporting trim/lowercase/uppercase
// (already exported from sanitizer.js). The contains export here takes precedence over
// the generic array contains in array-rules.js (handled below).
export {
  minLength,
  maxLength,
  pattern,
  email,
  url,
  uuid,
  slug,
  alphanumeric,
  alpha,
  numeric,
  contains,
  startsWith,
  endsWith,
  noHtml,
  noScript,
  trimmed,
} from "./rules/string-rules.js";
export * from "./rules/number-rules.js";
// Export array-rules members explicitly to avoid re-exporting contains,
// which is already exported from string-rules.js (string variant wins in barrel).
export {
  minItems,
  maxItems,
  unique,
  every,
  some,
  exactItems,
  noEmpty,
} from "./rules/array-rules.js";
export * from "./rules/date-rules.js";
export * from "./rules/graph-rules.js";
