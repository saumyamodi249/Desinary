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
      className="
        relative
        flex
        min-h-[calc(100vh-4.5rem)]
        w-full
        flex-col
        justify-between
        overflow-hidden
      "
    >
      {/* Background Hero Image (priority eager load) */}
      <img
        src="/Home/1st/bed.webp"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right md:object-center"
      />
      {/* Smooth left fade to blend out the hard seam line on the left side of bed.webp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[32%] bg-gradient-to-r from-white via-white/95 to-transparent"
      />

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          z-10
          w-full

          /* ================= MOBILE ================= */
          px-4
          pt-10
          pb-3

          /* ================= TABLET ================= */
          md:px-10
          md:pt-14
          md:pb-5

          /* ================= LAPTOP ================= */
          lg:w-[70%]
          lg:px-[120px]
          lg:pt-[93px]
          lg:pb-[207px]
        "
      >
        {/* =====================================================
            HEADING 1
        ====================================================== */}

        <motion.h1
          {...HERO_TITLE_LINE1_MOTION}
          className="
            mx-auto
            max-w-full
            text-center
            font-[Poppins]
            font-semibold
            align-middle
            text-[var(--theme-hero-title)]

            /* MOBILE */
            text-[24px]
            leading-[1.2]

            /* TABLET */
            md:max-w-[650px]
            md:text-[36px]
            md:leading-[1.15]

            /* LAPTOP */
            lg:mx-0
            lg:max-w-2xl
            lg:text-left
            lg:text-[48px]
            lg:leading-tight
          "
        >
          {hero.titleLine1}
        </motion.h1>

        {/* =====================================================
            HEADING 2
        ====================================================== */}

        <motion.h1
          {...HERO_TITLE_LINE2_MOTION}
          className="
            mx-auto
            max-w-full
            text-center
            font-[Poppins]
            font-semibold
            align-middle
            text-[var(--theme-hero-title)]

            /* MOBILE */
            mb-4
            text-[24px]
            leading-[1.2]

            /* TABLET */
            md:mb-5
            md:max-w-[650px]
            md:text-[36px]
            md:leading-[1.15]

            /* LAPTOP */
            lg:mx-0
            lg:mb-6
            lg:max-w-2xl
            lg:text-left
            lg:text-[48px]
            lg:leading-tight
          "
        >
          <span className="whitespace-nowrap">
            {hero.titleLine2Prefix}
          </span>{" "}
          <span
            className="
              mt-1
              block
              text-[var(--theme-hero-accent)]

              md:mt-0
              md:inline
            "
          >
            {hero.titleLine2Highlight}
          </span>
        </motion.h1>

        {/* =====================================================
            DESCRIPTION + BUTTON
        ====================================================== */}

        <div
          className="
            flex
            flex-col
            items-center

            /* MOBILE */
            mb-3

            /* TABLET */
            md:mb-5

            /* LAPTOP */
            lg:mb-16
            lg:items-start
          "
        >
          {/* ================= PARAGRAPH ================= */}

          <motion.p
            {...HERO_DESC_MOTION}
            className="
              mx-auto
              max-w-full
              text-center
              font-[Poppins]
              font-normal
              align-middle
              !text-[var(--theme-hero-description)]

              /* MOBILE */
              mb-4
              text-[13px]
              leading-[1.8]

              /* TABLET */
              md:mb-5
              md:max-w-[400px]
              md:text-[13px]
              md:leading-[1.75]

              /* LAPTOP */
              lg:mx-0
              lg:mb-8
              lg:max-w-2xl
              lg:text-left
              lg:text-[14px]
              lg:leading-normal
            "
          >
            {hero.description}
          </motion.p>

          {/* ================= BUTTON ================= */}

          <motion.button
            type="button"
            {...HERO_BUTTON_MOTION}
            className="
              flex
              items-center
              gap-2
              rounded-md
              bg-[var(--theme-btn-bg)]
              font-[Poppins]
              font-normal
              text-white

              /* MOBILE */
              px-5
              py-2.5
              text-[14px]

              /* TABLET */
              md:px-5
              md:py-2.5
              md:text-[14px]

              /* LAPTOP */
              lg:px-[10px]
              lg:py-[8px]
              lg:text-[14px]
            "
          >
            {hero.ctaLabel || "Design now"}

            <img
              src="/Home/1st/arrow.svg"
              alt="Arrow"
              className="
                h-3.5
                w-3.5
                translate-y-[1px]
              "
            />
          </motion.button>
        </div>
      </div>

      {/* =====================================================
          CLIENTS SECTION
      ====================================================== */}

      <div className="relative mx-auto w-full">
        <div
          className="
            relative
            z-20
            flex
            w-full
            flex-col
            items-center

            /* MOBILE */
            px-4
            pb-3

            /* TABLET */
            md:px-10
            md:pb-5

            /* LAPTOP */
            lg:items-start
            lg:px-[118px]
            lg:pb-[22px]
          "
        >
          {/* =================================================
              CLIENT IMAGES
          ================================================== */}

          <div
            className="
              flex
              items-center
              justify-center

              lg:justify-start
            "
          >
            {/* ================= CLIENT 1 ================= */}

            <motion.img
              {...getHeroAvatarMotion(0)}
              src="/Home/1st/4th person.webp"
              alt="Client"
              className="
                relative
                z-10
                cursor-pointer
                rounded-full
                border-2
                border-[var(--theme-hero-accent)]
                object-cover

                /* MOBILE */
                h-[34px]
                w-[34px]

                /* TABLET - SMALL */
                md:h-[32px]
                md:w-[32px]

                /* LAPTOP */
                lg:h-[58px]
                lg:w-[58px]
                lg:border-[3px]
              "
            />

            {/* ================= CLIENT 2 ================= */}

            <motion.img
              {...getHeroAvatarMotion(0.15)}
              src="/Home/1st/3rd person.webp"
              alt="Client"
              className="
                relative
                z-20
                -ml-2
                cursor-pointer
                rounded-full
                border-2
                border-[var(--theme-hero-accent)]
                object-cover

                /* MOBILE */
                h-[34px]
                w-[34px]

                /* TABLET - SMALL */
                md:h-[32px]
                md:w-[32px]
                md:-ml-2

                /* LAPTOP */
                lg:h-[58px]
                lg:w-[58px]
                lg:-ml-4
                lg:border-[3px]
              "
            />

            {/* ================= CLIENT 3 ================= */}

            <motion.img
              {...getHeroAvatarMotion(0.3)}
              src="/Home/1st/2nd person.webp"
              alt="Client"
              className="
                relative
                z-30
                -ml-2
                cursor-pointer
                rounded-full
                border-2
                border-[var(--theme-hero-accent)]
                object-cover

                /* MOBILE */
                h-[34px]
                w-[34px]

                /* TABLET - SMALL */
                md:h-[32px]
                md:w-[32px]
                md:-ml-2

                /* LAPTOP */
                lg:h-[58px]
                lg:w-[58px]
                lg:-ml-4
                lg:border-[3px]
              "
            />

            {/* ================= CLIENT 4 ================= */}

            <motion.img
              {...getHeroAvatarMotion(0.45)}
              src="/Home/1st/1st person.webp"
              alt="Client"
              className="
                relative
                z-40
                -ml-2
                cursor-pointer
                rounded-full
                border-2
                border-[var(--theme-hero-accent)]
                object-cover

                /* MOBILE */
                h-[34px]
                w-[34px]

                /* TABLET - SMALL */
                md:h-[32px]
                md:w-[32px]
                md:-ml-2

                /* LAPTOP */
                lg:h-[58px]
                lg:w-[58px]
                lg:-ml-4
                lg:border-[3px]
              "
            />
          </div>

          {/* =================================================
              CLIENT COUNT
          ================================================== */}

          <motion.div
            ref={countRef}
            {...HERO_CLIENT_COUNT_MOTION}
            className="
              flex
              items-center
              justify-center
              gap-1

              /* MOBILE */
              mt-0

              /* TABLET */
              md:mt-0

              /* LAPTOP */
              lg:mt-[-3px]
              lg:justify-start
            "
          >
            {/* ================= NUMBER ================= */}

            <span
              className="
                flex
                items-center
                font-semibold
                text-[var(--theme-hero-title)]

                /* MOBILE */
                text-[20px]

                /* TABLET - SMALL */
                md:text-[20px]

                /* LAPTOP */
                lg:text-[30px]
              "
            >
              {clientCount}

              <PiPlusThin
                className="
                  h-4
                  w-4

                  /* TABLET - SMALL */
                  md:h-4
                  md:w-4

                  /* LAPTOP */
                  lg:h-6
                  lg:w-6
                "
              />
            </span>

            {/* ================= CLIENTS ================= */}

            <span
              className="
                font-semibold
                text-[var(--theme-hero-accent)]

                /* MOBILE */
                text-[20px]

                /* TABLET - SMALL */
                md:text-[20px]

                /* LAPTOP */
                lg:text-[30px]
              "
            >
              {hero.clientLabel || "Clients"}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}