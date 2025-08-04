# Angular Services Style Guide

## Unique Conventions for this Codebase

### Injectable Root Provision

All services must use root-level provision:

```typescript
@Injectable({
  providedIn: "root",
})
export class DadJoke {
  // implementation
}
```

**Key Patterns:**

- Always use `providedIn: 'root'` for singleton behavior
- No manual provider registration needed

### Resource-Based Async Methods

Service methods must return ResourceRef for async operations:

```typescript
getJoke(jokeRequested: Signal<unknown>): ResourceRef<string | undefined> {
  return resource({
    params: () => ({ jokeRequested: jokeRequested() }),
    loader: async () => {
      // async implementation
    },
  });
}
```

**Key Patterns:**

- Return type must be `ResourceRef<T>`
- Accept Signal parameters for reactive updates
- Use `params` function to track signal dependencies

### Native Fetch API Usage

HTTP requests must use native fetch instead of HttpClient:

```typescript
const response = await fetch("https://icanhazdadjoke.com/", {
  headers: {
    Accept: "text/plain",
  },
});
const joke = await response.text();
```

**Key Patterns:**

- Use native `fetch()` API
- Set appropriate headers for content negotiation
- Use `.text()` for plain text responses

### Error Handling Pattern

Services must implement proper error handling within resource loaders:

```typescript
const errors = Math.random() < 0.5;
if (errors) {
  throw new Error("Failed to fetch a joke");
}
```

**Key Patterns:**

- Throw errors from loader functions
- Errors are automatically captured by ResourceRef
- Use descriptive error messages

### Artificial Delay for UX Testing

Include network delay simulation for testing loading states:

```typescript
await new Promise((resolve) => setTimeout(resolve, 1000));
```

**Key Patterns:**

- Simulate realistic network delays
- Use 1-second delay for testing
- Place delay before error simulation

### Signal Reactive Parameters

Service methods must react to signal changes through params:

```typescript
params: () => ({ jokeRequested: jokeRequested() });
```

**Key Patterns:**

- Destructure signal values in params function
- Resource automatically refetches when signals change
- Use descriptive parameter names
