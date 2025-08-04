# HTML Templates Style Guide

## Unique Conventions for this Codebase

### Minimal Document Structure

HTML documents must follow minimal, semantic structure:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>DadJoker2</title>
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body>
    <app-root></app-root>
  </body>
</html>
```

**Key Patterns:**

- Use `<!doctype html>` declaration
- Include `lang="en"` attribute on html element
- Set charset to "utf-8"
- Include responsive viewport meta tag
- Use base href for routing support
- Reference favicon from public directory
- Single app-root element in body

### Meta Tag Configuration

Head section must include essential meta tags:

**Key Patterns:**

- UTF-8 charset for international character support
- Viewport meta for responsive design
- Title matching application name
- Base href for Angular routing compatibility

### Root Component Integration

Body must contain only the Angular root component:

```html
<body>
  <app-root></app-root>
</body>
```

**Key Patterns:**

- Use custom element selector matching component
- No additional content in body
- Single point of entry for Angular application
- Clean, minimal body structure

### Asset References

Static assets must reference public directory:

```html
<link rel="icon" type="image/x-icon" href="favicon.ico" />
```

**Key Patterns:**

- Reference static assets from root path
- Use appropriate MIME types
- Keep asset references minimal
- Favor public directory for static files
