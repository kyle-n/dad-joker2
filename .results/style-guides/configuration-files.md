# Configuration Files Style Guide

## Unique Conventions for this Codebase

### ApplicationConfig Pattern

Application configuration must use the standalone ApplicationConfig approach:

```typescript
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection(), provideRouter(routes)],
};
```

**Key Patterns:**

- Export const with descriptive name `appConfig`
- Type as `ApplicationConfig`
- Group related providers together
- Include zoneless change detection provider

### Empty Routes Definition

Routes configuration follows minimal pattern for SPA:

```typescript
import { Routes } from "@angular/router";

export const routes: Routes = [];
```

**Key Patterns:**

- Export const named `routes`
- Type as `Routes`
- Use empty array for single-page applications
- Ready for extension when routing is needed

### TypeScript Configuration Inheritance

TypeScript configurations use inheritance pattern:

```jsonc
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": ["jasmine"]
  }
}
```

**Key Patterns:**

- Use `extends` to inherit from base configuration
- Specify environment-specific `outDir`
- Include only necessary type additions
- Maintain JSON with comments format

### Angular.json Build Configuration

Angular configuration emphasizes performance and modern practices:

```json
{
  "builder": "@angular/build:application",
  "options": {
    "browser": "src/main.ts",
    "tsConfig": "tsconfig.app.json",
    "assets": [
      {
        "glob": "**/*",
        "input": "public"
      }
    ]
  }
}
```

**Key Patterns:**

- Use `@angular/build:application` builder
- Point to `main.ts` as browser entry
- Configure assets with glob patterns
- Use `public` directory for static assets

### Package.json Angular CLI Integration

Scripts must integrate with Angular CLI:

```json
{
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  }
}
```

**Key Patterns:**

- Use `ng` commands for all development tasks
- Include watch mode for development
- Separate build configurations
- Standard Angular CLI script names

### Prettier Angular Configuration

Code formatting includes Angular-specific overrides:

```json
{
  "prettier": {
    "overrides": [
      {
        "files": "*.html",
        "options": {
          "parser": "angular"
        }
      }
    ]
  }
}
```

**Key Patterns:**

- Configure prettier overrides in package.json
- Use "angular" parser for HTML templates
- Target Angular template files specifically
