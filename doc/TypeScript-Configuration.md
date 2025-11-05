# TypeScript Configuration Guide

This document explains the TypeScript configuration (`tsconfig.json`) used in the PlaywrightMCP project.

## Overview

The TypeScript configuration is optimized for Playwright test automation with modern JavaScript features and strict type checking.

## Compiler Options

### Basic Configuration

- **Target**: `"ES2019"`
  - Specifies ECMAScript 2019 as the target JavaScript version
  - Ensures compatibility with modern Node.js versions while maintaining stable features

- **Module**: `"commonjs"`
  - Uses CommonJS module system
  - Standard for Node.js environments

### Type Checking

- **Strict**: `true`
  - Enables all strict type checking options
  - Provides maximum type safety and better code reliability

### Module Resolution

- **esModuleInterop**: `true`
  - Enables cleaner imports from non-ES6 modules
  - Improves compatibility with CommonJS modules

- **resolveJsonModule**: `true`
  - Allows importing JSON files as modules
  - Useful for test data and configuration files

### Path Management

- **baseUrl**: `"."`
  - Sets the base directory for module resolution
  - All relative paths are resolved from the project root

- **paths**:
  ```json
  {
    "@pages/*": ["tests/pages/*"],
    "@fixtures/*": ["tests/fixtures/*"],
    "@utils/*": ["tests/utils/*"]
  }
  ```
  - Configures path aliases for cleaner imports
  - Organizes test components logically:
    - `@pages`: Page Object Models
    - `@fixtures`: Test data and fixtures
    - `@utils`: Utility functions and helpers

### File Management

- **skipLibCheck**: `true`
  - Skips type checking of declaration files
  - Improves compilation performance

- **forceConsistentCasingInFileNames**: `true`
  - Ensures consistent file naming across different operating systems
  - Prevents case-sensitivity issues

### Deprecation Handling

- **ignoreDeprecations**: `"6.0"`
  - Ignores TypeScript 6.0 deprecation warnings
  - Maintains compatibility with current tooling

## File Inclusion/Exclusion

### Include
```json
"include": ["tests/**/*.ts"]
```
- Only includes TypeScript files in the tests directory
- Ensures compilation is focused on test files

### Exclude
```json
"exclude": ["node_modules"]
```
- Excludes node_modules from compilation
- Standard practice to improve build performance

## Best Practices

1. Keep the `strict` mode enabled for better type safety
2. Use path aliases (`@pages`, `@fixtures`, `@utils`) for cleaner imports
3. Maintain proper file organization within the `tests` directory
4. Follow the configured file naming conventions

## Related Files

- `playwright.config.ts`: Playwright-specific configuration
- Test files in `tests` directory
- Page objects in `tests/pages`
- Utility functions in `tests/utils`