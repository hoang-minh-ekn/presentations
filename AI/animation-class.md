# Animation Classes

All animation classes live in `src/scripts/animation.js` as exported functions and are registered in the `ANIMATE_PRESETS` map.

## Usage

Add `data-animate` and `data-animate-delay` attributes to any element inside a `.slide`. The presentation engine calls the matching preset automatically when the slide enters.

```html
<p data-animate="animate-fade-in" data-animate-delay="0.3">Hello</p>
```

---

## Available Presets

### Core (simple, safe on any element)

| Class | Effect | Best for |
|---|---|---|
| `animate-fade-in` | Opacity 0 → 1 | Subtitles, captions, supporting text |
| `animate-slide-up` | Fade in + slide up 30px | Most body text, list items |
| `animate-slide-down` | Fade in + slide down 30px | Kickers, labels at top |
| `animate-scale-in` | Fade in + scale 0.9 → 1 | Cards, icons, images |
| `animate-accent-line` | ScaleX 0 → 1 from left | Horizontal divider lines |

### Extended

| Class | Effect | Best for | Notes |
|---|---|---|---|
| `animate-blur-in` | Fade in from blur(12px) | Hero titles, featured text | Smooth, cinematic feel |
| `animate-text-reveal` | Words slide up with stagger | Plain text paragraphs, quotes | Modifies inner HTML — use on plain text only |
| `animate-clip-left` | Left-to-right wipe via clip-path | Images, code blocks, banners | Element must not have `overflow: visible` parent issues |
| `animate-bounce-in` | Scale 0.5→1 with spring overshoot | Icons, badges, call-outs | Cubic-bezier `[0.34, 1.56, 0.64, 1]` |
| `animate-counter` | Counts up from 0 to target number | Stat numbers, percentages | Reads element's text content as target; supports prefix/suffix |
| `animate-typewriter` | Types text char by char + cursor | Code snippets, CLI output | Reads text content; injects `.tw-text` + `.tw-cursor` spans |

---

## Rules

1. **Prefix**: All animation classes use the `animate-` prefix.
2. **Delay**: Always specify `data-animate-delay` in seconds. Start at `0.1` and increment by `0.1–0.15` per element.
3. **Initial state**: All `[data-animate]` elements start at `opacity: 0` via CSS. Do not set `opacity` manually on these elements.
4. **Plain text only**: `animate-text-reveal` and `animate-typewriter` replace `innerHTML`. Do not use on elements with child HTML (e.g. `<span class="text-accent">`).
5. **Counter format**: `animate-counter` reads the element's text content. Write the target value as text: `<span data-animate="animate-counter">98%</span>`. Prefix (`$`, `+`) and suffix (`%`, `k`) are preserved.
6. **Re-animation**: All presets are safe to call multiple times (slide revisit). Text-reveal and typewriter store original text in `data-*` attributes.

---

## Adding a New Preset

1. Export a function from `animation.js` following the signature `(target, opts = {}) => AnimationControls | void`
2. Add it to `ANIMATE_PRESETS` at the bottom of the file
3. Document it in this file

```javascript
export function animateMyEffect(target, opts = {}) {
  return animate(
    target,
    { opacity: [0, 1], /* keyframes */ },
    { duration: 0.6, ease: EASE_OUT, ...opts }
  )
}

// In ANIMATE_PRESETS:
'animate-my-effect': animateMyEffect,
```

---

## Timing Reference

Standard slide element timing pattern (matches section slide and hero slide templates):

```
0.1  — kicker (animate-slide-down)
0.2  — main title (animate-slide-up or animate-blur-in)
0.35 — secondary element (animate-slide-up)
0.45 — accent divider (animate-accent-line)
0.55 — subtitle / body (animate-fade-in or animate-text-reveal)
0.65+— additional items (stagger +0.1 per item)
```
