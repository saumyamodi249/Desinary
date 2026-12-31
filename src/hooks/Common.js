// ============================================================
// src/hooks/Common.js — shared custom hooks.
// ============================================================

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { scrollToTopSmooth } from "../utils/Common";

export function useBreakpoint() {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return {
    windowWidth,
    isMobile: windowWidth < 768,
    isTablet: windowWidth >= 768 && windowWidth < 1024,
    isDesktop: windowWidth >= 1024,
  };
}

export function useDarkMode(initial = false) {
  const [darkMode, setDarkMode] = useState(initial);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return [darkMode, setDarkMode];
}

export function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTopSmooth();
  }, [pathname]);
}

export function useQuickLink() {
  const location = useLocation();

  return (e, href) => {
    if (location.pathname === href) {
      e.preventDefault();
      scrollToTopSmooth();
    }
  };
}

export function useWheelSwiper(
  sliderContainerRef,
  swiperRef,
  { cardSelector, lockMs = 600, minDeltaY = 0, checkAnimating = false }
) {
  useEffect(() => {
    const container = sliderContainerRef.current;
    if (!container) return;

    let isLocked = false;

    const handleWheel = (e) => {
      const swiper = swiperRef.current;
      if (!swiper || swiper.destroyed) return;
      if (!e.target.closest(cardSelector)) return;
      if (minDeltaY > 0 && Math.abs(e.deltaY) < minDeltaY) return;

      e.preventDefault();

      if (isLocked || (checkAnimating && swiper.animating)) return;

      isLocked = true;

      if (e.deltaY > 0) {
        swiper.slideNext();
      } else if (e.deltaY < 0) {
        swiper.slidePrev();
      }

      setTimeout(() => {
        isLocked = false;
      }, lockMs);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [sliderContainerRef, swiperRef, cardSelector, lockMs, minDeltaY, checkAnimating]);
}
