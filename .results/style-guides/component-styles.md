# Component Styles Style Guide

## Unique Conventions for this Codebase

### Empty Component Styles Pattern

Component-specific styles are currently empty, indicating minimal styling approach:

```css
/* Component styles are intentionally empty */
```

**Key Patterns:**

- Create component-specific CSS files even if empty
- Use `.css` extension for component styles
- Maintain file structure for future styling needs
- Keep styles colocated with components

### StyleUrl Configuration

Components reference styles using singular `styleUrl`:

```typescript
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
```

**Key Patterns:**

- Use `styleUrl` (singular) not `styleUrls` (plural)
- Reference CSS file in same directory
- Use relative path starting with `./`
- Match component file naming convention

### Minimal Styling Philosophy

The codebase follows a minimal styling approach:

**Key Patterns:**

- Prefer browser default styles
- No CSS frameworks or libraries
- Component styles are kept empty initially
- Focus on functionality over visual design
- Maintain style files for future enhancement

### File Naming Convention

Style files must match component naming:

**Key Patterns:**

- Use same base name as component file
- Add `.css` extension
- Place in same directory as component
- Example: `app.ts` → `app.css`
