# Angular Templates Style Guide

## Unique Conventions for this Codebase

### Control Flow Syntax

Templates must use the new Angular control flow syntax instead of structural directives:

```html
@if (joke.status() === 'loading') {
<p>Loading...</p>
} @else if (joke.status() === 'error') {
<p>Error loading joke: {{joke.error()}}</p>
} @else {
<p>{{joke.value()}}</p>
}
```

**Key Patterns:**

- Use `@if` instead of `*ngIf`
- Use `@else if` for multiple conditions
- Use `@else` for default cases
- No need for `ng-container` wrappers

### Signal Interpolation

Display signal values using function call syntax:

```html
<h1>{{title()}}</h1>
```

**Key Patterns:**

- Always call signals as functions with `()`
- No need for async pipe or manual subscription

### ResourceRef Status Handling

Handle all ResourceRef states explicitly in templates:

```html
@if (joke.status() === 'loading') {
<p>Loading...</p>
} @else if (joke.status() === 'error') {
<p>Error loading joke: {{joke.error()}}</p>
} @else {
<p>{{joke.value()}}</p>
}
```

**Key Patterns:**

- Check `status()` for loading state
- Check `status()` for error state
- Use `error()` to display error messages
- Use `value()` to display successful data
- Handle all three states: loading, error, success

### Event Binding

Use standard Angular event binding with component methods:

```html
<button (click)="incrementClickCount()">Get Another Joke</button>
```

**Key Patterns:**

- Use parentheses for event binding
- Call protected component methods
- Use descriptive button text that matches functionality

### Minimal Template Structure

Keep templates simple and focused:

```html
<h1>{{title()}}</h1>

@if (joke.status() === 'loading') {
<p>Loading...</p>
} @else if (joke.status() === 'error') {
<p>Error loading joke: {{joke.error()}}</p>
} @else {
<p>{{joke.value()}}</p>
}

<button (click)="incrementClickCount()">Get Another Joke</button>
```

**Key Patterns:**

- Single responsibility per template section
- Clear visual separation between sections
- Consistent element structure (h1, p, button)
