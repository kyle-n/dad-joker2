# Angular Components Style Guide

## Unique Conventions for this Codebase

### Standalone Component Declaration

All components must be declared as standalone with explicit imports:

```typescript
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
```

**Key Patterns:**

- Use `imports` array instead of declarations in NgModule
- Use `styleUrl` (singular) instead of `styleUrls` array
- Use `templateUrl` pointing to separate HTML files

### Protected Member Accessibility

Component members accessed from templates must use protected accessibility:

```typescript
export class App {
  protected readonly title = signal("dad-joker2");
  protected readonly clickCount = signal(0);
  protected readonly joke: ResourceRef<string | undefined>;

  protected incrementClickCount(): void {
    this.clickCount.update((count) => count + 1);
  }
}
```

**Key Patterns:**

- All template-accessible properties are `protected readonly`
- All template-accessible methods are `protected`
- Private members for internal component logic only

### Signal-Based State Management

Components must use Angular signals for all reactive state:

```typescript
protected readonly title = signal('dad-joker2');
protected readonly clickCount = signal(0);
```

**Key Patterns:**

- Use `signal()` for primitive state
- Use `readonly` for signals that don't need external updates
- Update signals with `.update()` method for transformations

### Constructor Dependency Injection

Services are injected through constructor with readonly modifier:

```typescript
constructor(
  readonly dadJokeService: DadJoke
) {
  this.joke = dadJokeService.getJoke(this.clickCount);
}
```

**Key Patterns:**

- Use `readonly` for injected services
- Initialize resources immediately in constructor
- Pass signals as parameters to service methods

### Resource Integration Pattern

Components consume async data through ResourceRef pattern:

```typescript
protected readonly joke: ResourceRef<string | undefined>

constructor(readonly dadJokeService: DadJoke) {
  this.joke = dadJokeService.getJoke(this.clickCount);
}
```

**Key Patterns:**

- Declare ResourceRef as protected readonly property
- Initialize resource in constructor with signal parameters
- No manual subscription management needed
