# Slide Templates

Common reusable slide templates with rules for consistent structure, class naming, and animation timing.

---

## Section Transition Slide

Used between major topic sections (e.g., Section 01, Section 02…). Must always follow the same layout and class conventions as **Slide 1 (Hero)** in `sample-presentation.html`.

### Rules

1. Always use `slide-glow-tr` on the `<section>` for the ambient glow effect.
2. Always use the BEM class names: `slide-content`, `slide-kicker`, `slide-title`, `slide-accent-divider`, `slide-subtitle`.
3. The title uses `text-hero` (84px) — keep title text **short** (2–4 words) to avoid overflow.
4. Accent the last meaningful word in the title with `<span class="text-accent">`.
5. Kicker format: `// Section 0X` — monospace, dim, with `//` prefix.
6. Divider is always `w-24 h-px bg-accent`.
7. Subtitle is always `text-kicker text-lg max-w-lg` — one sentence, descriptive.
8. Minimum font size: 16px. Never use `text-xs` or `text-sm` on content.
9. Animation delays must follow the exact sequence below — do not change order or timing.

### Animation Timing

| Order | Element          | Class                 | Delay  |
|-------|------------------|-----------------------|--------|
| 1     | Kicker           | `animate-slide-down`  | `0.1`  |
| 2     | Title (h2)       | `animate-slide-up`    | `0.2`  |
| 3     | Accent Divider   | `animate-accent-line` | `0.45` |
| 4     | Subtitle (p)     | `animate-fade-in`     | `0.55` |

### HTML Template

```html
<!-- ── Section Transition Slide ─────────────────────────────── -->
<section class="slide slide-glow-tr">

  <!-- slide-content -->
  <div class="slide-content flex flex-col justify-center h-full gap-6">

    <p class="slide-kicker text-kicker font-mono"
       data-animate="animate-slide-down"
       data-animate-delay="0.1">
      // Section 0X
    </p>

    <h2 class="slide-title text-hero text-text-main leading-none"
        data-animate="animate-slide-up"
        data-animate-delay="0.2">
      Short <span class="text-accent">Title</span>
    </h2>

    <div class="slide-accent-divider w-24 h-px bg-accent"
         data-animate="animate-accent-line"
         data-animate-delay="0.45">
    </div>

    <p class="slide-subtitle text-kicker text-lg max-w-lg"
       data-animate="animate-fade-in"
       data-animate-delay="0.55">
      One-sentence description of what this section covers.
    </p>

  </div>

</section>
```

### Title Examples

Keep titles concise. Accent falls on the last meaningful word:

```
What is <span class="text-accent">Blockstudio?</span>
How to <span class="text-accent">Start</span>
Main <span class="text-accent">Functionalities</span>
Main <span class="text-accent">Structure</span>
SWOT <span class="text-accent">Analysis</span>
```

---

## Hero Slide (Title / Outro)

Used as the opening or closing slide of a presentation. Reference: Slide 1 and Slide 14 in `blockstudio-part-1.html`.

### Rules

1. Use `slide-glow-tr` for the ambient glow.
2. Kicker describes the brand or context (e.g., `// WordPress Development Evolved`).
3. Main title uses `text-hero` with partial `text-accent` coloring on brand name.
4. Divider `w-24 h-px bg-accent` separates title from subtitle.
5. Subtitle is `text-xl text-text-dim max-w-lg`.

### Animation Timing

| Order | Element        | Class                 | Delay  |
|-------|----------------|-----------------------|--------|
| 1     | Kicker         | `animate-slide-down`  | `0.1`  |
| 2     | Hero Title     | `animate-slide-up`    | `0.2`  |
| 3     | Accent Divider | `animate-accent-line` | `0.4`  |
| 4     | Subtitle       | `animate-fade-in`     | `0.55` |

---

## Content Slide (Header + Body)

Used for slides with a topic header and body content (lists, code, tables, etc.).

### Rules

1. Use a `flex flex-col h-full gap-6` wrapper.
2. Header block: `flex flex-col gap-2` with kicker + `text-slide-title` h2.
3. Body expands to fill remaining space: `flex-1 min-h-0` on the body container.
4. Kicker format: `0X. Section Name` — references the parent section.

### Animation Timing

| Order | Element        | Class                | Delay  |
|-------|----------------|----------------------|--------|
| 1     | Kicker         | `animate-slide-down` | `0.1`  |
| 2     | Title          | `animate-slide-up`   | `0.2`  |
| 3     | Body content   | `animate-fade-in`    | `0.3+` |

---

## Split Content Slide

Used when content should appear in two equal columns. Uses `slide-split-flex` CSS class.

### Rules

1. Use `slide-split-flex` on the body container (grid with 2 equal columns, `flex: 1`, `min-height: 0`).
2. Each column is a self-contained content card or block.
3. Stagger animation delays across columns.

### Template Snippet

```html
<div class="slide-split-flex">
  <!-- Left column -->
  <div class="...">...</div>
  <!-- Right column -->
  <div class="...">...</div>
</div>
```
