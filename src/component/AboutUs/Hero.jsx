import React from "react";
import { heroData } from "../../data/AboutUs";
import { motion } from "motion/react";
import { ABOUT_HERO_IMAGE_MOTION } from "../../animation/AboutUs";

const Hero = () => {
  return (
    <section className="w-full mx-auto px-4 md:px-10 lg:px-[120px] pt-7 md:pt-14 lg:pt-[80px] pb-6 md:pb-10 lg:pb-[60px] flex flex-col items-center bg-[var(--theme-bg-baby-pink)] transition-colors duration-300">
      <div className="w-full max-w-[1200px] text-center mb-6 md:mb-8 lg:mb-10">
        <h1 className="text-[24px] md:text-[36px] lg:text-[48px] font-semibold text-center mb-4 md:mb-5 lg:mb-6 leading-[34px] md:leading-[1.25] lg:leading-[1.25] w-full break-words">
          {[1, 2].map((lineNumber) => (
            <div
              key={lineNumber}
              className={`inline ${lineNumber === 2 ? "block xl:whitespace-nowrap" : "block"}`}
            >
              {heroData.title
                .filter((part) => part.line === lineNumber)
                .map((part, index) => (
                  <div className="inline" key={`${lineNumber}-${index}`}>
                    <div
                      className={`inline ${
                        part.variant === "org"
                          ? "text-[var(--theme-org)]"
                          : "text-[var(--theme-title)]"
                      }`}
                    >
                      {part.text}
                    </div>

                    {part.breakAfter && <br className={part.breakAfter} />}
                  </div>

                ))}
            </div>

          ))}
        </h1>

        <p className="text-[var(--theme-description)] text-[12px] md:text-[14px] font-normal leading-[22px] md:leading-[24px] max-w-[325px] md:max-w-[700px] lg:max-w-xl mx-auto">
          {heroData.description}
        </p>

      </div>

      <div className="w-full max-w-[1040px] overflow-hidden rounded-xl lg:rounded-md">
        <motion.img
          {...ABOUT_HERO_IMAGE_MOTION}
          src={heroData.decorSvg || "/AboutUs/1st.webp"}
          alt="Desinary interior"
          className="w-full h-auto rounded-xl lg:rounded-md block object-cover"
        />
      </div>

    </section>

  );
};

export default Hero;
