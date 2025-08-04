# Global Styles Style Guide

## Unique Conventions for this Codebase

### Minimal Global Styles Approach

Global styles file contains only basic structure with placeholder comment:

```css
/* You can add global styles to this file, and also import other style files */
```

**Key Patterns:**

- Maintain global styles file even if minimal
- Use instructional comments for future developers
- Keep global styles separate from component styles
- Reserve for truly global styling needs

### File Location and Naming

Global styles must be located at application root:

**Key Patterns:**

- Place `styles.css` in `src` directory
- Use standard Angular CLI naming convention
- Reference from angular.json configuration
- Keep separate from component-specific styles

### Angular.json Integration

Global styles must be configured in build process:

```json
"styles": [
  "src/styles.css"
]
```

**Key Patterns:**

- Include in angular.json styles array
- Use path relative to project root
- Ensure build system includes in compilation
- Maintain as first/primary global style file

### Future Extension Pattern

Global styles file is structured for future additions:

**Key Patterns:**

- Include helpful comments for developers
- Mention import capabilities for modular styles
- Maintain empty but ready-to-use structure
- Provide guidance through comments
