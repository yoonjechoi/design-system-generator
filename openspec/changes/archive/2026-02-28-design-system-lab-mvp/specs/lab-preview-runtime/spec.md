## ADDED Requirements

### Requirement: Real-time token injection to presets

The system SHALL apply updated token values to all supported preview presets without rebuilding the application.

#### Scenario: Token change updates active preset immediately

- **WHEN** a user changes token values in the lab
- **THEN** the active preset UI reflects the updated styles in real time

### Requirement: Multi-preset consistency

The system SHALL use a shared token runtime so the same token document produces consistent style semantics across all presets.

#### Scenario: Same token set yields consistent role mapping

- **WHEN** a user switches from one preset to another with the same token set
- **THEN** semantic roles such as background, text, and primary action map consistently without manual remapping

### Requirement: Minimum preset coverage

The system MUST provide at least five preset categories for preview validation.

#### Scenario: Preset catalog availability

- **WHEN** a user opens the lab preview preset selector
- **THEN** the selector shows five or more preset categories available for token validation
