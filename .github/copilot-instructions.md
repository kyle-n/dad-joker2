# Copilot Instructions for dad-joker2

## Overview Section

This file enables AI coding assistants to generate features aligned with the project's architecture and style. It is based only on actual, observed patterns from the codebase — not invented practices.

**Project Type**: Angular 20.1.0 single-page application using modern standalone components, signals, and zoneless change detection for fetching and displaying dad jokes from an external API.

**Architecture Philosophy**: Emphasizes simplicity, modern Angular patterns, reactive programming with signals, and minimal dependencies.

---

## File Category Reference

### Angular Components (`angular-components`)

**Purpose**: Standalone Angular components using modern reactive patterns
**Examples**: `./src/app/app.ts`
**Key Conventions**:

- Use standalone components with `imports` array
- All template-accessible members are `protected readonly` or `protected`
- Use Angular signals for reactive state management
- Inject services through constructor with `readonly` modifier
- Initialize ResourceRef objects in constructor

### Angular Services (`angular-services`)

**Purpose**: Injectable services providing data access through resource API
**Examples**: `./src/app/dad-joke.ts`
**Key Conventions**:

- Use `@Injectable({ providedIn: 'root' })` for singleton services
- Return `ResourceRef<T>` for async operations
- Accept Signal parameters for reactive updates
- Use native fetch API instead of HttpClient
- Include proper error handling and artificial delays for testing

### Angular Templates (`angular-templates`)

**Purpose**: Component templates using modern Angular control flow syntax
**Examples**: `./src/app/app.html`
**Key Conventions**:

- Use `@if/@else` control flow instead of structural directives
- Call signals as functions with `()` for interpolation
- Handle all ResourceRef states: loading, error, success
- Use standard event binding with `(click)`
- Keep templates minimal and focused

### Configuration Files (`configuration-files`)

**Purpose**: Application and build configuration using standalone patterns
**Examples**: `./src/app/app.config.ts`, `./angular.json`
**Key Conventions**:

- Use `ApplicationConfig` with providers array
- Include `provideZonelessChangeDetection()` provider
- Use TypeScript configuration inheritance
- Configure Prettier with Angular-specific overrides

### Test Files (`test-files`)

**Purpose**: Unit tests using TestBed with standalone component patterns
**Examples**: `./src/app/app.spec.ts`, `./src/app/dad-joke.spec.ts`
**Key Conventions**:

- Configure TestBed with `imports` and `provideZonelessChangeDetection()`
- Use fixture-based testing with manual change detection
- Keep service tests minimal with empty TestBed configuration
- Follow Jasmine describe/it structure

### Entry Points (`entry-points`)

**Purpose**: Application bootstrap using standalone bootstrapApplication
**Examples**: `./src/main.ts`
**Key Conventions**:

- Use `bootstrapApplication` with standalone component
- Import config separately and pass to bootstrap
- Include error handling with `.catch()`

---

## Feature Scaffold Guide

### Creating a New Component

When adding a new component, create these files:

1. **Component Class**: `component-name.ts` with standalone @Component decorator
2. **Template**: `component-name.html` with Angular control flow syntax
3. **Styles**: `component-name.css` (may be empty initially)
4. **Test**: `component-name.spec.ts` with TestBed configuration

**Naming Convention**: Use kebab-case for file names, PascalCase for class names

**Directory Structure**: Place in `src/app/` or appropriate subdirectory

### Creating a New Service

When adding a new service, create:

1. **Service Class**: `service-name.ts` with `@Injectable({ providedIn: 'root' })`
2. **Test**: `service-name.spec.ts` with basic injection test

**Integration Pattern**: Return `ResourceRef<T>` for async operations, accept Signal parameters

### Adding API Integration

For new API endpoints:

1. Create method in appropriate service
2. Use native fetch API with proper headers
3. Return ResourceRef with params function for reactivity
4. Include error handling and delay simulation
5. Accept Signal parameters for reactive updates

---

## Integration Rules

### Signal-Based State Management

- **Required**: All component state must use Angular signals
- **Pattern**: Use `signal()` for primitive values, `.update()` for modifications
- **Constraint**: No traditional property binding or manual change detection

### Resource API for Async Data

- **Required**: All async data operations must use `resource()` and `ResourceRef`
- **Pattern**: Services return ResourceRef, components consume directly
- **Constraint**: No manual Observable subscriptions or promise handling

### Standalone Component Architecture

- **Required**: All components must be standalone with explicit imports
- **Pattern**: Use `imports` array, no NgModule declarations
- **Constraint**: No dependency on traditional Angular modules

### Zoneless Change Detection

- **Required**: Must use `provideZonelessChangeDetection()` in all configurations
- **Pattern**: Include in ApplicationConfig and test configurations
- **Constraint**: No Zone.js-dependent patterns

### Protected Component Members

- **Required**: Template-accessible members must be `protected`
- **Pattern**: Use `protected readonly` for properties, `protected` for methods
- **Constraint**: No public template bindings

### Native Fetch for HTTP

- **Required**: Use native fetch API instead of Angular HttpClient
- **Pattern**: Configure headers appropriately, handle responses manually
- **Constraint**: No HttpClient or interceptor usage

---

## Example Prompt Usage

**User Request**: "Create a searchable dropdown that lets users filter by category"

**Expected AI Response**:

1. **Component**: `src/app/searchable-dropdown.ts`

   - Standalone component with imports
   - Protected signal for search term and filtered results
   - Constructor injection of any required services

2. **Template**: `src/app/searchable-dropdown.html`

   - @if control flow for dropdown state
   - Event binding for input changes
   - Signal interpolation for displaying results

3. **Styles**: `src/app/searchable-dropdown.css`

   - Empty initially following project convention

4. **Test**: `src/app/searchable-dropdown.spec.ts`

   - TestBed configuration with component imports
   - provideZonelessChangeDetection in providers
   - Basic creation and functionality tests

5. **Service Integration** (if needed): `src/app/category-filter.ts`
   - Injectable service with root provision
   - ResourceRef return type for async filtering
   - Signal-reactive parameters

**File Creation Pattern**: Follow exact naming conventions and directory structure as established in the codebase.
