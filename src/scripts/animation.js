/**
 * animation.js — Reusable Motion JS animation classes for slide transitions and element animations.
 *
 * Usage:
 *   import { animateIn, animateOut, animateElement } from './animation.js'
 *
 * Animation class naming: `animate-{description}`
 * e.g. animate-fade-in, animate-slide-up, animate-slide-down, animate-scale-in
 */

import { animate, stagger } from 'motion'

/* ─────────────────────────────────────────────
 * Constants
 * ───────────────────────────────────────────── */
const EASE_OUT = [0.16, 1, 0.3, 1]   // expo ease-out
const EASE_IN  = [0.7, 0, 0.84, 0]   // expo ease-in
const DURATION_IN  = 0.6
const DURATION_OUT = 0.45

/* ─────────────────────────────────────────────
 * Slide transition presets
 * ───────────────────────────────────────────── */

/**
 * Animate a slide entering the viewport.
 * @param {Element} el  - The slide element
 * @param {'up'|'down'|'fade'} direction
 * @returns {AnimationControls}
 */
export function slideIn(el, direction = 'up') {
  const yMap = { up: [40, 0], down: [-40, 0], fade: [0, 0] }
  const [yFrom, yTo] = yMap[direction] ?? yMap.up

  return animate(
    el,
    { opacity: [0, 1], y: [yFrom, yTo] },
    { duration: DURATION_IN, ease: EASE_OUT }
  )
}

/**
 * Animate a slide leaving the viewport.
 * @param {Element} el  - The slide element
 * @param {'up'|'down'|'fade'} direction
 * @returns {AnimationControls}
 */
export function slideOut(el, direction = 'up') {
  const yMap = { up: [0, -40], down: [0, 40], fade: [0, 0] }
  const [yFrom, yTo] = yMap[direction] ?? yMap.up

  return animate(
    el,
    { opacity: [1, 0], y: [yFrom, yTo] },
    { duration: DURATION_OUT, ease: EASE_IN }
  )
}

/* ─────────────────────────────────────────────
 * Element animation helpers
 * ───────────────────────────────────────────── */

/**
 * animate-fade-in: Fade an element in.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateFadeIn(target, opts = {}) {
  return animate(target, { opacity: [0, 1] }, { duration: 0.5, ease: EASE_OUT, ...opts })
}

/**
 * animate-slide-up: Slide element up into view.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateSlideUp(target, opts = {}) {
  return animate(
    target,
    { opacity: [0, 1], y: [30, 0] },
    { duration: DURATION_IN, ease: EASE_OUT, ...opts }
  )
}

/**
 * animate-slide-down: Slide element down into view.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateSlideDown(target, opts = {}) {
  return animate(
    target,
    { opacity: [0, 1], y: [-30, 0] },
    { duration: DURATION_IN, ease: EASE_OUT, ...opts }
  )
}

/**
 * animate-scale-in: Scale element in from centre.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateScaleIn(target, opts = {}) {
  return animate(
    target,
    { opacity: [0, 1], scale: [0.9, 1] },
    { duration: DURATION_IN, ease: EASE_OUT, ...opts }
  )
}

/**
 * animate-stagger: Stagger-animate a list of child elements.
 * @param {string|Element} parent  - Parent selector / element
 * @param {string} childSelector   - CSS selector for children
 * @param {object} opts
 */
export function animateStagger(parent, childSelector = '*', opts = {}) {
  const children = typeof parent === 'string'
    ? document.querySelectorAll(`${parent} ${childSelector}`)
    : parent.querySelectorAll(childSelector)

  return animate(
    children,
    { opacity: [0, 1], y: [20, 0] },
    { duration: 0.5, ease: EASE_OUT, delay: stagger(0.08), ...opts }
  )
}

/**
 * animate-accent-line: Animate an accent underline / divider expanding.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateAccentLine(target, opts = {}) {
  return animate(
    target,
    { scaleX: [0, 1], opacity: [0, 1] },
    { duration: 0.6, ease: EASE_OUT, transformOrigin: 'left', ...opts }
  )
}

/* ─────────────────────────────────────────────
 * Extended animation helpers
 * ───────────────────────────────────────────── */

/**
 * animate-blur-in: Fade in from a blurred state.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateBlurIn(target, opts = {}) {
  return animate(
    target,
    { opacity: [0, 1], filter: ['blur(12px)', 'blur(0px)'] },
    { duration: 0.7, ease: EASE_OUT, ...opts }
  )
}

/**
 * animate-text-reveal: Reveal text word-by-word with upward stagger.
 * Works on plain text elements. Safe to re-animate on slide revisit.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateTextReveal(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  const { delay: baseDelay = 0, ...restOpts } = opts

  // Override CSS opacity: 0 — child words handle their own opacity
  el.style.opacity = '1'

  // Split text into word spans once; store original to survive re-navigation
  if (!el.dataset.wordSplit) {
    el.dataset.wordSplit = el.textContent.trim()
    el.innerHTML = el.dataset.wordSplit
      .split(/\s+/)
      .map(w => `<span class="anim-word" style="display:inline-block">${w}</span>`)
      .join(' ')
  }

  return animate(
    el.querySelectorAll('.anim-word'),
    { opacity: [0, 1], y: [20, 0] },
    {
      duration: 0.45,
      ease: EASE_OUT,
      delay: stagger(0.07, { startDelay: baseDelay }),
      ...restOpts,
    }
  )
}

/**
 * animate-clip-left: Wipe element in from left to right using clip-path.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateClipLeft(target, opts = {}) {
  return animate(
    target,
    { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'], opacity: [1, 1] },
    { duration: 0.7, ease: EASE_OUT, ...opts }
  )
}

/**
 * animate-bounce-in: Spring-style scale-in with overshoot.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateBounceIn(target, opts = {}) {
  return animate(
    target,
    { opacity: [0, 1], scale: [0.5, 1] },
    { duration: DURATION_IN, ease: [0.34, 1.56, 0.64, 1], ...opts }
  )
}

/**
 * animate-counter: Count up from 0 to the element's numeric text content.
 * Supports optional prefix/suffix (e.g. "$100", "98%").
 * Uses rAF with expo ease-out for smooth counting.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateCounter(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target

  // Store original text so re-navigation works correctly
  if (!el.dataset.counterTarget) {
    el.dataset.counterTarget = el.textContent.trim()
  }

  const text     = el.dataset.counterTarget
  const numMatch = text.match(/[\d.]+/)
  const end      = numMatch ? parseFloat(numMatch[0]) : 0
  const numIdx   = numMatch ? text.indexOf(numMatch[0]) : 0
  const prefix   = text.slice(0, numIdx)
  const suffix   = text.slice(numIdx + (numMatch?.[0].length ?? 0))
  const decimals = (numMatch?.[0].match(/\.(\d+)/)?.[1] ?? '').length

  el.style.opacity = '1'
  el.textContent = prefix + (0).toFixed(decimals) + suffix

  const dur      = (opts.duration ?? 1.5) * 1000
  const delayMs  = (opts.delay ?? 0) * 1000
  const start    = performance.now()

  function tick(now) {
    const elapsed = Math.max(0, now - start - delayMs)
    const t       = Math.min(elapsed / dur, 1)
    const eased   = t === 0 ? 0 : t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
    el.textContent = prefix + (end * eased).toFixed(decimals) + suffix
    if (t < 1) requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}

/**
 * animate-typewriter: Reveal text character by character with a blinking cursor.
 * @param {Element|string} target
 * @param {object} opts
 */
export function animateTypewriter(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target

  // Store original text so re-navigation works correctly
  if (!el.dataset.twOriginal) {
    el.dataset.twOriginal = el.textContent.trim()
  }

  const text = el.dataset.twOriginal
  el.style.opacity = '1'
  el.innerHTML = `<span class="tw-text"></span><span class="tw-cursor" aria-hidden="true">▋</span>`

  const textEl   = el.querySelector('.tw-text')
  const cursorEl = el.querySelector('.tw-cursor')
  const dur      = (opts.duration ?? 1.2) * 1000
  const delayMs  = (opts.delay ?? 0) * 1000
  const start    = performance.now()

  function tick(now) {
    const elapsed  = Math.max(0, now - start - delayMs)
    const progress = Math.min(elapsed / dur, 1)
    textEl.textContent = text.slice(0, Math.floor(text.length * progress))
    if (progress < 1) {
      requestAnimationFrame(tick)
    } else {
      // Fade cursor out after a short pause
      setTimeout(() => {
        if (cursorEl) {
          cursorEl.style.transition = 'opacity 0.4s'
          cursorEl.style.opacity = '0'
        }
      }, 1000)
    }
  }

  requestAnimationFrame(tick)
}

/* ─────────────────────────────────────────────
 * Preset map (used by data-animate attribute)
 * ───────────────────────────────────────────── */
export const ANIMATE_PRESETS = {
  'animate-fade-in':      animateFadeIn,
  'animate-slide-up':     animateSlideUp,
  'animate-slide-down':   animateSlideDown,
  'animate-scale-in':     animateScaleIn,
  'animate-accent-line':  animateAccentLine,
  'animate-blur-in':      animateBlurIn,
  'animate-text-reveal':  animateTextReveal,
  'animate-clip-left':    animateClipLeft,
  'animate-bounce-in':    animateBounceIn,
  'animate-counter':      animateCounter,
  'animate-typewriter':   animateTypewriter,
}

