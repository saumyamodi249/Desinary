import { PiPlusThin } from "react-icons/pi";
import { motion } from "motion/react";
import { hero } from "../../data/Home";
import { useCountUp } from "../../hooks/Home";
import {
  HERO_TITLE_LINE1_MOTION,
  HERO_TITLE_LINE2_MOTION,
  HERO_DESC_MOTION,
  HERO_BUTTON_MOTION,
  getHeroAvatarMotion,
  HERO_CLIENT_COUNT_MOTION,
} from "../../animation/Home";

export default function Hero() {
  const { ref: countRef, count: clientCount } = useCountUp(200, {
    duration: 1400,
    amount: 0.2,
  });

  return (
    <section
      className="relative flex min-h-[calc(100vh-4.5rem)] w-full flex-col justify-between overflow-hidden"
    >

      <img
        src="/Home/1st/bed.webp"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right md:object-center"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[18%] bg-gradient-to-r from-white via-white/80 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between">
      <div
        className="relative z-10 w-full px-4 pt-10 pb-3 md:px-10 md:pt-14 md:pb-5 lg:w-[70%] lg:px-[120px] lg:pt-[93px] lg:pb-[207px]"
      >

        <motion.h1
          {...HERO_TITLE_LINE1_MOTION}
          className="mx-auto max-w-full text-center font-[Poppins] font-semibold align-middle text-[var(--theme-hero-title)] text-[24px] leading-[1.2] md:max-w-[650px] md:text-[36px] md:leading-[1.15] lg:mx-0 lg:max-w-2xl lg:text-left lg:text-[48px] lg:leading-tight"
        >
          {hero.titleLine1}
        </motion.h1>

        <motion.h1
          {...HERO_TITLE_LINE2_MOTION}
          className="mx-auto max-w-full text-center font-[Poppins] font-semibold align-middle text-[var(--theme-hero-title)] mb-4 text-[24px] leading-[1.2] md:mb-5 md:max-w-[650px] md:text-[36px] md:leading-[1.15] lg:mx-0 lg:mb-6 lg:max-w-2xl lg:text-left lg:text-[48px] lg:leading-tight"
        >
          <div className="inline whitespace-nowrap">
            {hero.titleLine2Prefix}
          </div>{" "}

          <div
            className="mt-1 block text-[var(--theme-hero-accent)] md:mt-0 md:inline"
          >
            {hero.titleLine2Highlight}
          </div>

        </motion.h1>

        <div
          className="flex flex-col items-center mb-3 md:mb-5 lg:mb-16 lg:items-start"
        >

          <motion.p
            {...HERO_DESC_MOTION}
            className="mx-auto max-w-full text-center font-[Poppins] font-normal align-middle !text-[var(--theme-hero-description)] mb-4 text-[13px] leading-[1.8] md:mb-5 md:max-w-[400px] md:text-[13px] md:leading-[1.75] lg:mx-0 lg:mb-8 lg:max-w-2xl lg:text-left lg:text-[14px] lg:leading-normal"
          >
            {hero.description}
          </motion.p>

          <motion.button
            type="button"
            {...HERO_BUTTON_MOTION}
            className="flex items-center gap-2 rounded-md bg-[var(--theme-btn-bg)] font-[Poppins] font-normal text-white px-5 py-2.5 text-[14px] md:px-5 md:py-2.5 md:text-[14px] lg:px-[10px] lg:py-[8px] lg:text-[14px]"
          >
            {hero.ctaLabel || "Design now"}

            <img
              src="/Home/1st/arrow.svg"
              alt="Arrow"
              className="h-3.5 w-3.5 translate-y-[1px]"
            />
          </motion.button>

        </div>

      </div>

      <div className="relative mx-auto w-full">
        <div
          className="relative z-20 flex w-full flex-col items-center px-4 pb-3 md:px-10 md:pb-5 lg:items-start lg:px-[120px] lg:pb-[22px]"
        >

          <div
            className="flex items-center justify-center lg:justify-start"
          >
            {hero.clientAvatars.map((avatar, index) => (
              <motion.img
                key={avatar.src}
                {...getHeroAvatarMotion(avatar.delay)}
                src={avatar.src}
                alt={avatar.alt}
                className={`relative ${avatar.zIndex} ${
                   index > 0 ? "-ml-2 md:-ml-2 lg:-ml-4" : ""
                 } cursor-pointer rounded-full border-2 border-[var(--theme-hero-accent)] object-cover h-[34px] w-[34px] md:h-[32px] md:w-[32px] lg:h-[58px] lg:w-[58px] lg:border-[3px]`}
              />
            ))}
          </div>

          <motion.div
            ref={countRef}
            {...HERO_CLIENT_COUNT_MOTION}
            className="flex items-center justify-center gap-1 mt-0 md:mt-0 lg:mt-[-3px] lg:justify-start"
          >

            <div
              className="flex items-center font-semibold text-[var(--theme-hero-title)] text-[20px] md:text-[20px] lg:text-[30px]"
            >
              {clientCount}

              <PiPlusThin
                className="h-4 w-4 md:h-4 md:w-4 lg:h-6 lg:w-6"
              />
            </div>

            <div
              className="inline font-semibold text-[var(--theme-hero-accent)] text-[20px] md:text-[20px] lg:text-[30px]"
            >
              {hero.clientLabel || "Clients"}
            </div>

          </motion.div>

        </div>

      </div>

      </div>

    </section>

  );
}
