'use client';

import { useEffect } from 'react';

function findScrollableAncestor(target: EventTarget | null): HTMLElement | null {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.getAttribute('role') === 'dialog' || node.dataset.lenisPrevent !== undefined) {
      return node;
    }
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      node.scrollHeight > node.clientHeight + 1
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

export function SmoothScrollProvider() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Preserve native touch inertia on coarse-pointer devices
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = 0;
    let isProgrammaticScroll = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clampY = (y: number) => Math.max(0, Math.min(getMaxScroll(), y));

    const stopAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      // Frame-rate-independent exponential smoothing (silky on 60Hz–144Hz displays)
      const smoothing = 1 - Math.exp(-dt * 8.5);
      const delta = targetY - currentY;

      if (Math.abs(delta) < 0.4) {
        currentY = targetY;
        isProgrammaticScroll = true;
        window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
        isProgrammaticScroll = false;
        stopAnimation();
        return;
      }

      currentY += delta * smoothing;
      isProgrammaticScroll = true;
      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
      isProgrammaticScroll = false;

      rafId = window.requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (isCoarsePointer || event.ctrlKey || event.metaKey) return;
      if (document.body.style.overflow === 'hidden') return;
      if (findScrollableAncestor(event.target)) return;

      event.preventDefault();

      let deltaY = event.deltaY;
      if (event.deltaMode === 1) {
        deltaY *= 32;
      } else if (event.deltaMode === 2) {
        deltaY *= window.innerHeight;
      }

      // Sync current position if idle
      if (rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      targetY = clampY(targetY + deltaY * 1.05);
      startAnimation();
    };

    const handleScroll = () => {
      // Keep synced with native scrollbar drag, keyboard navigation, or browser jumps
      if (!isProgrammaticScroll && rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(
          event.key
        )
      ) {
        stopAnimation();
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const destination = document.querySelector(href);
      if (!destination) return;

      event.preventDefault();
      currentY = window.scrollY;
      const rect = destination.getBoundingClientRect();
      targetY = clampY(window.scrollY + rect.top);
      startAnimation();

      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', href);
      }
    };

    const handleResize = () => {
      targetY = clampY(targetY);
      currentY = clampY(window.scrollY);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    return () => {
      stopAnimation();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return null;
}
