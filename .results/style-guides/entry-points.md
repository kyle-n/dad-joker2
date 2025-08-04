# Entry Points Style Guide

## Unique Conventions for this Codebase

### Bootstrap Application Pattern

Application entry must use standalone bootstrapApplication:

```typescript
import { bootstrapApplication } from "@angular/platform-browser";
import { appConfig } from "./app/app.config";
import { App } from "./app/app";

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
```

**Key Patterns:**

- Import `bootstrapApplication` from platform-browser
- Import application config and root component separately
- Use standalone component (App) as root
- Include error handling with `.catch()`
- Log errors to console for debugging

### Import Organization

Imports must be organized in specific order:

1. Angular platform imports first
2. Application configuration
3. Root component
4. Follow with bootstrap call

**Key Patterns:**

- Group Angular framework imports at top
- Separate application-specific imports
- Use consistent relative import paths
- Keep imports minimal and focused

### Error Handling

Bootstrap must include proper error handling:

```typescript
.catch((err) => console.error(err));
```

**Key Patterns:**

- Always include `.catch()` for bootstrap errors
- Use arrow function for error handler
- Log to console for development visibility
- Use descriptive error parameter name

### File Structure

Entry point files must follow Angular CLI conventions:

**Key Patterns:**

- Name file `main.ts` in src directory
- Keep file focused and minimal
- Single responsibility: bootstrap application
- No additional business logic in entry point
