# Test Files Style Guide

## Unique Conventions for this Codebase

### TestBed Standalone Component Configuration

Component tests must configure TestBed with imports and zoneless providers:

```typescript
beforeEach(async () => {
  await TestBed.configureTestingModule({
    imports: [App],
    providers: [provideZonelessChangeDetection()],
  }).compileComponents();
});
```

**Key Patterns:**

- Use `imports` array instead of declarations
- Include `provideZonelessChangeDetection()` provider
- Call `compileComponents()` for async setup
- Use async beforeEach for proper component compilation

### Component Testing Pattern

Component tests follow fixture-based testing:

```typescript
it("should create the app", () => {
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  expect(app).toBeTruthy();
});
```

**Key Patterns:**

- Create fixture with `TestBed.createComponent()`
- Access component through `fixture.componentInstance`
- Use `toBeTruthy()` for existence checks

### DOM Testing with Manual Change Detection

DOM testing requires manual change detection triggering:

```typescript
it("should render title", () => {
  const fixture = TestBed.createComponent(App);
  fixture.detectChanges();
  const compiled = fixture.nativeElement as HTMLElement;
  expect(compiled.querySelector("h1")?.textContent).toContain("Hello, dad-joker2");
});
```

**Key Patterns:**

- Call `fixture.detectChanges()` before DOM assertions
- Cast `nativeElement` to `HTMLElement`
- Use optional chaining for DOM queries
- Use `toContain()` for partial text matching

### Service Testing Minimal Configuration

Service tests use minimal TestBed configuration:

```typescript
describe("DadJoke", () => {
  let service: DadJoke;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DadJoke);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
```

**Key Patterns:**

- Empty `configureTestingModule({})` for root-provided services
- Use `TestBed.inject()` to get service instances
- Store service reference in describe block variable
- Use synchronous beforeEach for service setup

### Test File Organization

Tests are colocated with source files using `.spec.ts` suffix:

**Key Patterns:**

- Name test files with `.spec.ts` extension
- Place tests adjacent to source files
- Mirror source file naming convention
- Import from relative paths

### Jasmine Test Structure

All tests follow standard Jasmine describe/it structure:

```typescript
describe("ComponentName", () => {
  // setup in beforeEach

  it("should do something specific", () => {
    // test implementation
  });
});
```

**Key Patterns:**

- Use component/service name in describe block
- Use descriptive "should" statements in it blocks
- Group related tests in same describe block
- Keep test descriptions action-oriented
