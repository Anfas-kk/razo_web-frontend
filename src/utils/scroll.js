import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HERO_CHAPTER_PROGRESS = [0.0, 45 / 159, 0.66, 1.0];

let activeLockCount = 0;
let savedOverflow = '';
let savedPaddingRight = '';
let activeScrollTween = null;

// Unified smooth-wheel engine state (desktop mouse-wheel & touchpad damping)
let engineRefCount = 0;
let cinematicStepsEnabled = false;
let currentY = 0;
let targetY = 0;
let lastWrittenY = 0;
let isGliding = false;
let isInternalWrite = false;
let currentDamping = 4.8;
let lastTickMs = 0;
let detachEngineListeners = null;

// Hero step-scroll state (1 scroll gesture -> next chapter inside razo-hero-outer-boundary)
let isStepAnimating = false;
let stepDirection = 0;
let stepCooldownUntil = 0;

function applyWindowScroll(y) {
  isInternalWrite = true;
  window.scrollTo(0, y);
  lastWrittenY = window.scrollY;
  isInternalWrite = false;
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Syncs the smooth-wheel engine with the actual window scroll position
 * (used after programmatic jumps, popstate restoration, or view switches).
 */
export function syncSmoothScroll(y = typeof window !== 'undefined' ? window.scrollY : 0) {
  currentY = y;
  targetY = y;
  lastWrittenY = y;
  isGliding = false;
}

/**
 * Cancels any active programmatic scroll tween (e.g., if user starts manual wheel/touch).
 */
export function cancelSmoothScroll() {
  if (activeScrollTween) {
    activeScrollTween.kill();
    activeScrollTween = null;
  }
  isStepAnimating = false;
}

/**
 * Smoothly scrolls window to targetY using cinematic acceleration and deceleration,
 * or jumps immediately when prefers-reduced-motion is enabled.
 */
export function smoothScrollToY(
  targetDestY,
  {
    duration = 1.35,
    ease = 'power2.inOut',
    interruptOnWheel = true,
    interruptOnTouch = true,
    onComplete,
    onInterrupt,
  } = {}
) {
  if (typeof window === 'undefined') return;

  cancelSmoothScroll();

  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clampedY = Math.max(0, Math.min(Math.round(targetDestY), maxY));

  if (prefersReducedMotion() || Math.abs(window.scrollY - clampedY) < 2) {
    applyWindowScroll(clampedY);
    syncSmoothScroll(window.scrollY);
    ScrollTrigger.update();
    onComplete?.();
    return;
  }

  // Stop any residual wheel glide cleanly before starting controlled tween
  isGliding = false;

  const state = { y: window.scrollY };
  const stopOnUserInput = () => {
    cancelSmoothScroll();
    syncSmoothScroll(window.scrollY);
  };

  if (interruptOnWheel) {
    window.addEventListener('wheel', stopOnUserInput, { passive: true, once: true });
  }
  if (interruptOnTouch) {
    window.addEventListener('touchstart', stopOnUserInput, { passive: true, once: true });
  }

  const cleanupInputListeners = () => {
    if (interruptOnWheel) {
      window.removeEventListener('wheel', stopOnUserInput);
    }
    if (interruptOnTouch) {
      window.removeEventListener('touchstart', stopOnUserInput);
    }
  };

  activeScrollTween = gsap.to(state, {
    y: clampedY,
    duration,
    ease,
    onUpdate: () => {
      applyWindowScroll(state.y);
      syncSmoothScroll(window.scrollY);
      ScrollTrigger.update();
    },
    onComplete: () => {
      activeScrollTween = null;
      syncSmoothScroll(window.scrollY);
      ScrollTrigger.update();
      cleanupInputListeners();
      onComplete?.();
    },
    onInterrupt: () => {
      activeScrollTween = null;
      syncSmoothScroll(window.scrollY);
      cleanupInputListeners();
      onInterrupt?.();
    },
  });
}

/**
 * Smoothly scrolls to a DOM element by ID with sticky header offset.
 */
export function scrollToElementById(id, { offset = 88, duration = 1.25, ease = 'power2.inOut' } = {}) {
  if (typeof document === 'undefined') return false;
  const el = document.getElementById(id);
  if (!el) return false;

  const rect = el.getBoundingClientRect();
  const targetDestY = Math.max(0, rect.top + window.scrollY - offset);
  smoothScrollToY(targetDestY, { duration, ease, interruptOnWheel: true });
  return true;
}

function getHeroBoundaries() {
  const heroTrigger = ScrollTrigger.getById('hero-master-trigger');
  if (!heroTrigger || heroTrigger.end <= heroTrigger.start) return null;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const start = Math.max(0, Math.round(heroTrigger.start));
  const end = Math.min(maxY, Math.round(heroTrigger.end));
  const span = end - start;

  const stops = HERO_CHAPTER_PROGRESS.map((p) => ({
    y: Math.max(0, Math.min(maxY, Math.round(start + span * p))),
    isHero: true,
  }));

  const collectionsEl = document.getElementById('razo-collections');
  const exitY = collectionsEl
    ? Math.min(maxY, Math.max(end + 24, Math.round(collectionsEl.getBoundingClientRect().top + window.scrollY - 56)))
    : Math.min(maxY, end + 24);

  return { start, end, stops, exitY };
}

/**
 * Advances smoothly to the next or previous chapter inside `razo-hero-outer-boundary`
 * (including exiting the final frame_159 stop down into #razo-collections).
 */
export function stepLandingScroll(direction) {
  if (typeof window === 'undefined') return false;
  const hero = getHeroBoundaries();
  if (!hero) return false;

  const y = window.scrollY;
  const allStops = [...hero.stops, { y: hero.exitY, isHero: false }];

  const targetStop =
    direction > 0
      ? allStops.find((s) => s.y > y + 28)
      : [...allStops].reverse().find((s) => s.y < y - 28);

  if (!targetStop) return false;

  const isExitTransition = !targetStop.isHero;
  const duration = isExitTransition ? 1.25 : 1.55;
  const ease = isExitTransition ? 'power3.inOut' : 'sine.inOut';

  isStepAnimating = true;
  stepDirection = direction;
  stepCooldownUntil = performance.now() + duration * 1000 + 180;

  smoothScrollToY(targetStop.y, {
    duration,
    ease,
    interruptOnWheel: false,
    interruptOnTouch: true,
    onComplete: () => {
      isStepAnimating = false;
      stepCooldownUntil = performance.now() + 140;
    },
    onInterrupt: () => {
      isStepAnimating = false;
      stepCooldownUntil = performance.now() + 80;
    },
  });

  return true;
}

/**
 * Checks if a wheel target resides inside an independently scrollable vertical container
 * (e.g., modal, drawer) that can still scroll in the given deltaY direction.
 */
function hasScrollableAncestor(target, deltaY) {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
      node.scrollHeight > node.clientHeight + 1
    ) {
      const atTop = node.scrollTop <= 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

function startSmoothScrollEngine() {
  if (typeof window === 'undefined' || detachEngineListeners) return;

  syncSmoothScroll(window.scrollY);
  lastTickMs = performance.now();

  let touchStartY = null;
  let touchStartedInHero = false;

  const onWheel = (e) => {
    if (prefersReducedMotion()) return;
    if (
      activeLockCount > 0 ||
      document.documentElement.style.overflow === 'hidden' ||
      document.body.style.overflow === 'hidden'
    ) {
      return;
    }
    // Allow pinch-to-zoom, Shift+Wheel horizontal scroll, or horizontal touchpad pans
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 32;
    else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

    if (Math.abs(delta) < 0.1) return;
    if (hasScrollableAncestor(e.target, delta)) return;

    const dir = delta > 0 ? 1 : -1;
    const hero = cinematicStepsEnabled ? getHeroBoundaries() : null;
    const insideHero = Boolean(
      hero &&
        (window.scrollY < hero.end + 12 ||
          (isStepAnimating && window.scrollY <= hero.exitY + 20 && stepDirection > 0))
    );

    // 1. Inside `razo-hero-outer-boundary`: one scroll gesture plays to next/previous chapter like a video
    if (insideHero) {
      // Allow top-of-page scroll-up bounce to pass naturally
      if (dir < 0 && window.scrollY <= 1) {
        return;
      }

      e.preventDefault();

      // Ignore tiny trackpad resting micro-jitter
      if (Math.abs(delta) < 6) return;

      const now = performance.now();
      if (isStepAnimating || now < stepCooldownUntil) {
        if (dir !== stepDirection && Math.abs(delta) >= 18) {
          stepLandingScroll(dir);
        } else if (Math.abs(delta) >= 12) {
          stepCooldownUntil = Math.max(stepCooldownUntil, now + 140);
        }
        return;
      }

      stepLandingScroll(dir);
      return;
    }

    // 2. Below `razo-hero-outer-boundary`: previous smooth damped wheel scrolling
    if (activeScrollTween) {
      cancelSmoothScroll();
      syncSmoothScroll(window.scrollY);
    }

    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    if (isGliding && Math.sign(delta) !== Math.sign(targetY - currentY)) {
      targetY = currentY;
    }

    if (!isGliding) {
      currentY = window.scrollY;
      targetY = window.scrollY;
      lastWrittenY = window.scrollY;
      lastTickMs = performance.now();
    }

    const isDiscreteWheel = e.deltaMode === 1 || (Math.abs(delta) >= 48 && Number.isInteger(delta));
    const gain = isDiscreteWheel ? 0.85 : 0.92;
    currentDamping = isDiscreteWheel ? 5.2 : 6.8;

    let nextTarget = Math.max(0, Math.min(maxY, targetY + delta * gain));

    // When scrolling UP back into the hero from #razo-collections, land cleanly on frame_159 (hero.end)
    if (hero && dir < 0 && currentY > hero.end + 12 && nextTarget <= hero.end + 12) {
      e.preventDefault();
      isGliding = false;
      isStepAnimating = true;
      stepDirection = -1;
      stepCooldownUntil = performance.now() + 1350;
      smoothScrollToY(hero.end, {
        duration: 1.15,
        ease: 'power3.inOut',
        interruptOnWheel: false,
        interruptOnTouch: true,
        onComplete: () => {
          isStepAnimating = false;
          stepCooldownUntil = performance.now() + 140;
        },
        onInterrupt: () => {
          isStepAnimating = false;
          stepCooldownUntil = performance.now() + 80;
        },
      });
      return;
    }

    if (
      Math.abs(nextTarget - currentY) < 0.25 &&
      ((delta < 0 && currentY <= 0) || (delta > 0 && currentY >= maxY - 0.5))
    ) {
      return;
    }

    e.preventDefault();
    targetY = nextTarget;
    isGliding = true;
  };

  const onTouchStart = (e) => {
    if (isGliding) {
      syncSmoothScroll(window.scrollY);
    }
    if (!cinematicStepsEnabled || prefersReducedMotion() || e.touches.length !== 1) {
      touchStartY = null;
      touchStartedInHero = false;
      return;
    }

    const hero = getHeroBoundaries();
    const inHero = Boolean(hero && window.scrollY <= hero.end + 12);
    if (inHero && !hasScrollableAncestor(e.target, 1)) {
      touchStartY = e.touches[0].clientY;
      touchStartedInHero = true;
    } else {
      touchStartY = null;
      touchStartedInHero = false;
    }
  };

  const onTouchMove = (e) => {
    if (!touchStartedInHero || touchStartY === null || e.touches.length !== 1) return;
    const dy = touchStartY - e.touches[0].clientY;
    if (Math.abs(dy) < 10) return;

    e.preventDefault();
    if (Math.abs(dy) >= 36 && !isStepAnimating) {
      const dir = dy > 0 ? 1 : -1;
      touchStartY = e.touches[0].clientY;
      touchStartedInHero = false;
      stepLandingScroll(dir);
    }
  };

  const onTouchEnd = () => {
    touchStartY = null;
    touchStartedInHero = false;
  };

  const onKeyDown = (e) => {
    if (!cinematicStepsEnabled || prefersReducedMotion()) return;
    if (
      activeLockCount > 0 ||
      document.documentElement.style.overflow === 'hidden' ||
      document.body.style.overflow === 'hidden'
    ) {
      return;
    }
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const hero = getHeroBoundaries();
    if (!hero || window.scrollY > hero.end + 12) return;

    if (['ArrowDown', 'PageDown'].includes(e.key)) {
      if (stepLandingScroll(1)) e.preventDefault();
    } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
      if (stepLandingScroll(-1)) e.preventDefault();
    }
  };

  const onNativeScroll = () => {
    if (isInternalWrite) return;
    if (isGliding && Math.abs(window.scrollY - lastWrittenY) > 4) {
      syncSmoothScroll(window.scrollY);
    }
  };

  const onTick = () => {
    if (activeScrollTween) return;

    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTickMs) / 1000));
    lastTickMs = now;

    if (!isGliding) return;

    if (prefersReducedMotion()) {
      applyWindowScroll(targetY);
      syncSmoothScroll(window.scrollY);
      ScrollTrigger.update();
      return;
    }

    const alpha = 1 - Math.exp(-currentDamping * dt);
    currentY += (targetY - currentY) * alpha;

    if (Math.abs(targetY - currentY) < 0.35) {
      currentY = targetY;
      isGliding = false;
    }

    applyWindowScroll(currentY);
    ScrollTrigger.update();
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('scroll', onNativeScroll, { passive: true });
  gsap.ticker.add(onTick);

  detachEngineListeners = () => {
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('scroll', onNativeScroll);
    gsap.ticker.remove(onTick);
    detachEngineListeners = null;
  };
}

/**
 * Mounts the unified GSAP-synced smooth scroll engine once at the app root.
 * When `cinematicSteps` is true, each scroll inside `razo-hero-outer-boundary`
 * smoothly plays to the next chapter (through frame_159), while sections below
 * use standard damped smooth scrolling.
 */
export function useSmoothScroll(enabled = true, { cinematicSteps = false } = {}) {
  useEffect(() => {
    cinematicStepsEnabled = Boolean(enabled && cinematicSteps);
    if (!enabled) {
      cancelSmoothScroll();
      return undefined;
    }
    engineRefCount++;
    if (engineRefCount === 1) {
      startSmoothScrollEngine();
    }
    return () => {
      engineRefCount = Math.max(0, engineRefCount - 1);
      if (engineRefCount === 0 && detachEngineListeners) {
        detachEngineListeners();
      }
    };
  }, [enabled, cinematicSteps]);
}

/**
 * Reference-counted body scroll lock with scrollbar compensation to prevent layout shift.
 */
export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked || typeof document === 'undefined') return;

    if (activeLockCount === 0) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      savedOverflow = document.documentElement.style.overflow;
      savedPaddingRight = document.body.style.paddingRight;

      // Lock root html element rather than body so position:sticky headers stay pinned to the viewport
      document.documentElement.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    }
    activeLockCount++;

    return () => {
      activeLockCount = Math.max(0, activeLockCount - 1);
      if (activeLockCount === 0) {
        document.documentElement.style.overflow = savedOverflow;
        document.body.style.paddingRight = savedPaddingRight;
      }
    };
  }, [isLocked]);
}

/**
 * Observes a container element once using IntersectionObserver and adds `is-revealed`
 * to both the root (if it has `.reveal-fade-up` / `.reveal-stagger`) and any descendant reveal elements.
 */
export function useRevealOnScroll(containerRef, { threshold = 0.06, rootMargin = '0px 0px -20px 0px' } = {}) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root) return;

    const targets = [];
    if (root.classList.contains('reveal-fade-up') || root.classList.contains('reveal-stagger')) {
      targets.push(root);
    }
    root.querySelectorAll('.reveal-fade-up, .reveal-stagger').forEach((el) => {
      targets.push(el);
    });

    if (targets.length === 0) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [containerRef, threshold, rootMargin]);
}
