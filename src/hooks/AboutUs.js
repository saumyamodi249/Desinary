// ============================================================
// src/hooks/AboutUs.js — custom hooks for AboutUs page sections.
// ============================================================

import { useLayoutEffect, useRef, useState } from "react";
import { useWheelSwiper } from "./Common";

export function useTeamSlider() {
  const swiperRef = useRef(null);
  const sliderContainerRef = useRef(null);
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleReadMore = (id) => {
    setExpandedCard((prevId) => (prevId === id ? null : id));
  };

  useWheelSwiper(sliderContainerRef, swiperRef, {
    cardSelector: ".team-card",
    lockMs: 650,
    minDeltaY: 10,
    checkAnimating: true,
  });

  useLayoutEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;

    requestAnimationFrame(() => {
      if (window.innerWidth < 1024) {
        if (swiper.wrapperEl) {
          swiper.wrapperEl.style.height = "";
        }
        swiper.updateSize();
        swiper.updateSlides();
        swiper.update();
        return;
      }

      let maxHeight = 0;
      swiper.slides.forEach((slide) => {
        const card = slide.querySelector(".team-card");
        if (card) {
          const height = card.getBoundingClientRect().height;
          if (height > maxHeight) maxHeight = height;
        }
      });

      swiper.wrapperEl.style.height = `${maxHeight}px`;
      swiper.updateSize();
      swiper.updateSlides();
      swiper.update();
    });
  }, [expandedCard]);

  return {
    swiperRef,
    sliderContainerRef,
    expandedCard,
    toggleReadMore,
  };
}
