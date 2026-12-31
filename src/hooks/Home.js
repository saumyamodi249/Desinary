// ============================================================
// src/hooks/Home.js — custom hooks for Home page sections.
// ============================================================

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { BEFORE_AFTER_SPLIT_ANIMATION } from "../animation/Home";

export function useCountUp(target, { duration = 1400, amount = 0.2 } = {}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount });

  useEffect(() => {
    if (!isInView) return;

    const startTime = performance.now();
    let animationFrame;

    const animateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateCount);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, target, duration]);

  return { ref, count };
}

export function useBeforeAfterSlider() {
  const [split, setSplit] = useState(50);
  const [containerWidth, setContainerWidth] = useState(1400);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const animationRef = useRef(null);

  const runSplitAnimation = () => {
    if (animationRef.current) {
      animationRef.current.stop();
    }

    animationRef.current = animate(50, BEFORE_AFTER_SPLIT_ANIMATION.keyframes, {
      ...BEFORE_AFTER_SPLIT_ANIMATION.options,
      onUpdate: (value) => {
        if (!isDragging.current) {
          setSplit(value);
        }
      },
      onComplete: () => setSplit(50),
    });
  };

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => {
      animationRef.current?.stop();
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  const handlePointerDown = (e) => {
    isDragging.current = true;
    animationRef.current?.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    const box = e.currentTarget.parentElement.getBoundingClientRect();
    const newSplit = ((e.clientX - box.left) / box.width) * 100;
    setSplit(Math.min(100, Math.max(0, newSplit)));
  };

  const handlePointerUp = (e) => {
    isDragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return {
    split,
    containerRef,
    containerWidth,
    runSplitAnimation,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}

export function useFaqAccordion(defaultOpen = 0) {
  const [open, setOpen] = useState(defaultOpen);
  const toggleItem = (index) => setOpen((prev) => (prev === index ? -1 : index));
  return { open, toggleItem };
}
