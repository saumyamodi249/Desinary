import { motion } from "motion/react";

import {
  portfolioCategories,
  portfolioHeading,
  portfolioData,
} from "../../data/Portfolio";
import { usePortfolioFilter } from "../../hooks/Portfolio";
import { getResponsiveSpan } from "../../utils/Portfolio";
import { resolvePublicPath } from "../../utils/Common";
import { getPortfolioItemMotion } from "../../animation/Portfolio";

const Portfolioshow = () => {
  const { activeCategory, setActiveCategory, filteredData } =
    usePortfolioFilter(portfolioData, "All");

  return (
    <section className="w-full bg-[var(--theme-Portfolio-bg)] pt-8 md:pt-14 lg:pt-[89.81px] pb-12 md:pb-16 lg:pb-[108px]">
      <div className="mx-auto w-full max-w-[1600px] px-4 md:px-10 lg:px-[120px]">

      <div className="flex flex-col items-center lg:flex-row lg:justify-between lg:items-start gap-4 lg:gap-8">

        <div className="max-w-2xl lg:max-w-xl">
          <h2 className="text-center lg:text-left text-[24px] md:text-[36px] lg:text-5xl font-semibold text-[var(--theme-Portfolio-title)] leading-normal tracking-tight md:tracking-normal mb-4 md:mb-6 lg:mb-[64.19px]">

            <div className="inline md:hidden">
              {portfolioHeading.titleLine1}
              <br />
              {portfolioHeading.titleLine2Normal}{portfolioHeading.titleLine2Highlight}{" "}
              <div className="inline text-[var(--theme-Portfolio-org)]">
                {portfolioHeading.titleLine2End?.trim()}
              </div>

            </div>

            <div className="hidden md:inline">
              {portfolioHeading.titleLine1} {portfolioHeading.titleLine2Normal}{portfolioHeading.titleLine2Highlight}
              <br />
            </div>

            <div className="hidden md:inline text-[var(--theme-Portfolio-org)]">
              {portfolioHeading.titleLine2End?.trim()}
            </div>

          </h2>

        </div>

        <div className="max-w-2xl mx-auto lg:mx-0 lg:max-w-xl">
          <p className="text-center lg:text-left text-[12px] md:text-[13px] lg:text-sm font-normal leading-relaxed text-[var(--theme-Portfolio-description)] mb-6 md:mb-8 lg:mb-0">
            {portfolioHeading.description}
          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 md:flex md:flex-row gap-3 md:gap-3 max-w-[320px] md:max-w-none mx-auto lg:mx-0 justify-center lg:justify-start mb-8 md:mb-10">
        {portfolioCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`w-full md:w-[130px] h-[40px] md:h-[36px] rounded-md border text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center ${activeCategory === category               ? "bg-[var(--theme-Portfolio-org)] text-white border-[var(--theme-Portfolio-org)] hover:bg-[var(--theme-portfolio-btn-bg-hover)]"               : "text-[var(--theme-body-text-color)] border-[var(--theme-about-us-border)] hover:border-[var(--theme-about-us-border-hover)] bg-[var(--theme-portfolio-btn-bg)]"               }`}
          >
            {category}
          </button>

        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
        {filteredData.map((item, index) => (
          <motion.div
            {...getPortfolioItemMotion(index)}
            key={item.id}
            className={`w-full overflow-hidden rounded-xl lg:rounded-md ${getResponsiveSpan(               item.className             )}`}
          >
            <img
              src={resolvePublicPath(item.image)}
              alt={item.category}
              loading="lazy"
              decoding="async"
              className="w-full h-auto lg:h-full object-cover"
            />
          </motion.div>

        ))}
      </div>

      </div>

    </section>

  );
};

export default Portfolioshow;
