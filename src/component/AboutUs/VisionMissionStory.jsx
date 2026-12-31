import React from "react";
import { motion } from "motion/react";
import { visionMissionStoryData } from "../../data/AboutUs";
import {
  getVmsMobileCardMotion,
  getVmsTabletCardMotion,
  getVmsDesktopCardMotion,
} from "../../animation/AboutUs";
import { getVmsSteppedStyle } from "../../utils/AboutUs";

const VisionMissionStory = () => {
  return (
    <section className="w-full overflow-hidden bg-[var(--theme-bg)] px-4 py-10 transition-colors duration-300 md:px-10 md:py-14 lg:px-[120px] lg:py-[80px]">
      
      {/* ================= 1. MOBILE VIEW (< md) ================= */}
      <div className="flex w-full max-w-md flex-col mx-auto md:hidden">
        {visionMissionStoryData.map((item, index) => (
          <motion.div
            key={item.id}
            {...getVmsMobileCardMotion(index)}
            style={getVmsSteppedStyle({
              index,
              total: visionMissionStoryData.length,
              stepOffset: 16,
              marginTopStep: -24,
            })}
            className="relative rounded-xl border border-[var(--theme-vision-mission-story-border)] bg-[var(--theme-vision-mission-story-box)] p-6 shadow-lg transition-all duration-300 hover:border-[var(--theme-vision-mission-story-hover-border)] hover:bg-[var(--theme-vision-mission-story-hover-box)]"
          >
            <h2 className="text-[20px] font-medium text-[var(--theme-vision-mission-story)] mb-3 md:mb-4">
              {item.title}
            </h2>
            <p className="text-[12px] font-normal leading-[1.7] text-[var(--theme-vision-mission-story-description)] whitespace-pre-line">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ================= 2. TABLET VIEW (md to lg) ================= */}
      <div className="mx-auto hidden w-full max-w-[760px] flex-col md:flex lg:hidden">
        {visionMissionStoryData.map((item, index) => (
          <motion.div
            key={item.id}
            {...getVmsTabletCardMotion(index)}
            style={getVmsSteppedStyle({
              index,
              total: visionMissionStoryData.length,
              stepOffset: 36,
              marginTopStep: -35,
            })}
            className="relative flex items-start gap-8 rounded-md border border-[var(--theme-vision-mission-story-border)] bg-[var(--theme-vision-mission-story-box)] p-8 shadow-xl transition-all duration-300 hover:border-[var(--theme-vision-mission-story-hover-border)] hover:bg-[var(--theme-vision-mission-story-hover-box)]"
          >
            <h2 className="w-[140px] xl:w-[180px] shrink-0 text-[24px] font-medium text-[var(--theme-bg-Testimonials-title-text)]">
              {item.title}
            </h2>
            <p className="flex-1 text-[14px] font-normal leading-relaxed text-[var(--theme-vision-mission-story-description)] whitespace-pre-line">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ================= 3. LAPTOP / DESKTOP VIEW (lg+) ================= */}
      <div className="relative mx-auto hidden h-[760px] w-full max-w-[1200px] lg:block">
        {visionMissionStoryData.map((item, index) => (
          <motion.div
            key={item.id}
            {...getVmsDesktopCardMotion(index, index * 40)}
            style={getVmsSteppedStyle({
              index,
              total: visionMissionStoryData.length,
              stepOffset: 80,
              desktop: true,
            })}
            className="absolute flex items-start rounded-md border border-[var(--theme-vision-mission-story-border)] bg-[var(--theme-vision-mission-story-box)] px-[32px] pt-[32px] pb-[36px] shadow-sm transition-all duration-300 hover:border-[var(--theme-vision-mission-story-hover-border)] hover:bg-[var(--theme-vision-mission-story-hover-box)]"
          >
            <div className="flex w-full items-start gap-8 xl:gap-14 2xl:gap-16">
              <h2 className="w-[140px] xl:w-[180px] shrink-0 text-[32px] font-medium text-[var(--theme-bg-Testimonials-title-text)]">
                {item.title}
              </h2>
              <p className="flex-1 text-[14px] font-normal leading-relaxed text-[var(--theme-vision-mission-story-description)] whitespace-pre-line">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default VisionMissionStory;