/**
 * presentation.js — Slide navigation and lifecycle logic.
 *
 * - Keyboard: ArrowDown / ArrowRight / Space → next slide
 *             ArrowUp  / ArrowLeft           → prev slide
 * - Scroll: wheel down → next, wheel up → prev
 * - Touch: swipe up → next, swipe down → prev
 * - Elements with [data-animate] are auto-animated on slide enter.
 */

import $ from 'jquery'
import { slideIn, slideOut, ANIMATE_PRESETS } from './animation.js'

/* ─────────────────────────────────────────────
 * State
 * ───────────────────────────────────────────── */
let currentIndex = 0
let isAnimating  = false

/* ─────────────────────────────────────────────
 * Init
 * ───────────────────────────────────────────── */
export function initPresentation() {
  const $slides = $('.slide')

  if ($slides.length === 0) return

  // Hide all slides initially; show only first
  $slides.css({ opacity: 0, display: 'none' })
  showSlide(0, 'none')

  // Bind navigation
  bindKeyboard($slides)
  bindScroll($slides)
  bindTouch($slides)
  bindNavButtons($slides)
  updateProgressBar($slides)
}

/* ─────────────────────────────────────────────
 * Slide transitions
 * ───────────────────────────────────────────── */
async function goTo(nextIndex, $slides) {
  if (isAnimating) return
  if (nextIndex < 0 || nextIndex >= $slides.length) return
  if (nextIndex === currentIndex) return

  isAnimating = true

  const direction = nextIndex > currentIndex ? 'up' : 'down'
  const $current  = $slides.eq(currentIndex)
  const $next     = $slides.eq(nextIndex)

  // Animate current slide out
  await slideOut($current[0], direction).finished

  $current.css('display', 'none')

  // Reset any inline styles Motion JS persisted from previous animations.
  // Without this, elements with opacity:1 in their inline style override the
  // CSS [data-animate]{opacity:0} rule, causing a flash during the delay period.
  resetAnimatedElements($next)

  // Show and animate next slide in
  $next.css('display', 'flex')
  currentIndex = nextIndex
  updateProgressBar($slides)

  await slideIn($next[0], direction).finished

  // Trigger element animations inside the new slide
  runElementAnimations($next)

  isAnimating = false
}

function showSlide(index, transition = 'up') {
  const $slides = $('.slide')
  const $slide  = $slides.eq(index)

  $slide.css({ display: 'flex' })

  if (transition === 'none') {
    $slide.css('opacity', 1)
    runElementAnimations($slide)
    return
  }

  slideIn($slide[0], transition).then(() => runElementAnimations($slide))
}

/* ─────────────────────────────────────────────
 * Element animations via [data-animate]
 * ───────────────────────────────────────────── */

/**
 * Remove inline styles set by Motion JS on [data-animate] elements so that
 * the CSS `[data-animate] { opacity: 0 }` rule takes effect again before the
 * slide fade-in starts. Prevents the "flash → invisible → animate" artifact.
 */
function resetAnimatedElements($slide) {
  $slide.find('[data-animate]').each(function () {
    this.style.removeProperty('opacity')
    this.style.removeProperty('transform')
    this.style.removeProperty('filter')
    this.style.removeProperty('clip-path')
  })
}

function runElementAnimations($slide) {
  $slide.find('[data-animate]').each(function () {
    const preset  = $(this).data('animate')
    const delay   = parseFloat($(this).data('animate-delay') ?? 0)
    const handler = ANIMATE_PRESETS[preset]

    if (handler) {
      handler(this, { delay })
    }
  })
}

/* ─────────────────────────────────────────────
 * Input bindings
 * ───────────────────────────────────────────── */
function bindKeyboard($slides) {
  $(document).on('keydown', (e) => {
    if (['ArrowDown', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault()
      goTo(currentIndex + 1, $slides)
    }
    if (['ArrowUp', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault()
      goTo(currentIndex - 1, $slides)
    }
  })
}

function bindScroll($slides) {
  let scrollTimeout = null

  $(window).on('wheel', (e) => {
    e.preventDefault()

    if (scrollTimeout) return

    scrollTimeout = setTimeout(() => { scrollTimeout = null }, 800)

    if (e.originalEvent.deltaY > 0) {
      goTo(currentIndex + 1, $slides)
    } else {
      goTo(currentIndex - 1, $slides)
    }
  }, { passive: false })
}

function bindTouch($slides) {
  let startY = 0

  $(document).on('touchstart', (e) => {
    startY = e.originalEvent.touches[0].clientY
  })

  $(document).on('touchend', (e) => {
    const endY = e.originalEvent.changedTouches[0].clientY
    const diff = startY - endY

    if (Math.abs(diff) < 50) return

    if (diff > 0) goTo(currentIndex + 1, $slides)
    else          goTo(currentIndex - 1, $slides)
  })
}

function bindNavButtons($slides) {
  $(document).on('click', '[data-nav="next"]', () => goTo(currentIndex + 1, $slides))
  $(document).on('click', '[data-nav="prev"]', () => goTo(currentIndex - 1, $slides))
}

/* ─────────────────────────────────────────────
 * Progress bar
 * ───────────────────────────────────────────── */
function updateProgressBar($slides) {
  const pct = (($slides.length > 1)
    ? (currentIndex / ($slides.length - 1)) * 100
    : 100).toFixed(1)

  $('.presentation-progress-bar').css('width', `${pct}%`)
  $('.presentation-slide-count').text(`${currentIndex + 1} / ${$slides.length}`)
}

/* ─────────────────────────────────────────────
 * Auto-init on DOM ready
 * ───────────────────────────────────────────── */
$(() => initPresentation())
