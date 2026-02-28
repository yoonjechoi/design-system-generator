## ADDED Requirements

### Requirement: Vibe prompt to semantic token conversion

The system SHALL convert a natural-language vibe prompt into a normalized semantic token JSON document using a fixed schema.

#### Scenario: Prompt conversion succeeds with valid input

- **WHEN** a user submits a non-empty vibe prompt
- **THEN** the system returns a token document containing required semantic groups for color, typography, spacing, and radius

### Requirement: Fallback token generation

The system SHALL generate fallback-safe token values when the prompt is ambiguous or underspecified.

#### Scenario: Ambiguous prompt still produces usable tokens

- **WHEN** a user submits a vague prompt such as "깔끔한 느낌"
- **THEN** the system returns a complete token document with default fallback values and marks the result as fallback-applied

### Requirement: Token schema validation

The system MUST validate generated tokens against a versioned schema before persistence or preview injection.

#### Scenario: Invalid token structure is rejected

- **WHEN** generated token output is missing required keys or contains invalid value types
- **THEN** the system rejects the output and returns validation errors by field
