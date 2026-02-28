## ADDED Requirements

### Requirement: Multi-target token export

The system SHALL export an approved token set into Tailwind config format, CSS variables, and Style Dictionary JSON.

#### Scenario: Export succeeds for all required formats

- **WHEN** a user requests export for an approved token set
- **THEN** the system produces artifacts for Tailwind config, CSS variable bundle, and Style Dictionary input

### Requirement: Draft and release export modes

The system SHALL support draft export for rapid iteration and release export for validated delivery.

#### Scenario: Draft export available before validation pass

- **WHEN** a user chooses draft mode
- **THEN** export artifacts are generated without requiring stress-test pass

#### Scenario: Release export requires validation pass

- **WHEN** a user chooses release mode and required stress checks are not passed
- **THEN** the system blocks final export and reports blocking checks

### Requirement: Export metadata traceability

The system MUST include metadata in export jobs linking the artifact to token set version and validation status.

#### Scenario: Export includes provenance metadata

- **WHEN** an export job completes
- **THEN** metadata records token set identifier, version, mode (draft or release), and validation summary
