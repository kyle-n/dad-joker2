# Data Layer Domain Analysis

## Overview

The data layer is implemented using Angular's modern resource API, injectable services, and native fetch API. The architecture prioritizes simplicity and reactive data flow while maintaining proper error handling and caching strategies.

## Key Patterns and Conventions

### Resource API for Async Data

The application uses Angular's resource() function for all async data operations:

```typescript
// From src/app/dad-joke.ts
getJoke(jokeRequested: Signal<unknown>): ResourceRef<string | undefined> {
  return resource({
    params: () => ({ jokeRequested: jokeRequested() }),
    loader: async () => {
      const response = await fetch('https://icanhazdadjoke.com/', {
        headers: {
          Accept: 'text/plain',
        },
      });
      const joke = await response.text();
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
      const errors = Math.random() < 0.5;
      if (errors) {
        throw new Error('Failed to fetch a joke');
      }
      return joke
    },
  });
}
```

### Injectable Service Pattern

Services use the @Injectable decorator with root-level provision:

```typescript
@Injectable({
  providedIn: "root",
})
export class DadJoke {
  // service implementation
}
```

### Signal-Reactive Parameters

Resources react to signal changes through the params function:

```typescript
params: () => ({ jokeRequested: jokeRequested() });
```

This pattern ensures that when the `jokeRequested` signal updates, the resource automatically refetches data.

### Native Fetch API

HTTP requests use the native fetch API rather than Angular's HttpClient:

```typescript
const response = await fetch("https://icanhazdadjoke.com/", {
  headers: {
    Accept: "text/plain",
  },
});
const joke = await response.text();
```

### Explicit Error Handling

The data layer includes intentional error simulation for testing error states:

```typescript
const errors = Math.random() < 0.5;
if (errors) {
  throw new Error("Failed to fetch a joke");
}
```

### Artificial Delay Simulation

Network delays are simulated for testing loading states:

```typescript
await new Promise((resolve) => setTimeout(resolve, 1000));
```

## Data Flow Architecture

### Service-to-Component Integration

1. Services are injected into components through constructor injection
2. Components call service methods with signal parameters
3. Services return ResourceRef objects that components can consume directly

```typescript
// In component constructor
constructor(
  readonly dadJokeService: DadJoke
) {
  this.joke = dadJokeService.getJoke(this.clickCount);
}
```

### Reactive Data Dependencies

Resources automatically update when their signal dependencies change:

- Component updates `clickCount` signal
- Resource detects change through params function
- Resource re-executes loader function
- Component receives updated data through ResourceRef

## Caching and State Management

- Resources provide automatic caching based on parameter changes
- No explicit cache invalidation - relies on parameter-based caching
- State is managed reactively through ResourceRef status tracking

## Error Boundaries

Error handling is integrated into the resource pattern:

- Errors thrown in loader functions are captured by ResourceRef
- Components can access error state through `joke.error()`
- Error state is displayed in templates using resource status

## API Integration Patterns

- RESTful API consumption using fetch
- Text-based response parsing
- Custom headers for content negotiation
- Single endpoint pattern (no complex API routing)

This data layer architecture emphasizes reactive data flow, automatic caching, and integrated error handling while maintaining simplicity and modern Angular patterns.
