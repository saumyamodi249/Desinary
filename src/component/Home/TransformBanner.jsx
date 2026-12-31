import { motion } from "motion/react";
import { transformBanner } from "../../data/Home";
import { TRANSFORM_BANNER_MOTION } from "../../animation/Home";
import { splitTransformTitle } from "../../utils/Home";

export default function TransformBanner() {
  const { line1, line2 } = splitTransformTitle(transformBanner);

  return (
    <section className="relative overflow-hidden">
      {/* Full Background Hall Image */}
      <img
        src={transformBanner.image}
        alt="Interior transformed with Desinary"
        className="h-[260px] md:h-[380px] lg:h-full w-full object-cover"
      />

      {/* Centered Overlay */}
      <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8 lg:pr-[263px] lg:pl-[275px] lg:pt-[234px] lg:pb-[222px]">
        {/* 60% Transparent Box Banner */}
        <motion.div
          {...TRANSFORM_BANNER_MOTION}
          className="flex h-auto w-full max-w-[340px] md:max-w-[620px] lg:max-w-[780px] items-center justify-center rounded-xl bg-black/60 px-6  lg:px-20 py-4  lg:py-8 text-center font-bold shadow-2xl backdrop-blur-md border border-white/10"
        >
          <h2 className="text-center text-xl md:text-2xl lg:text-[32px] font-bold tracking-tight text-white capitalize">
            <span className="block whitespace-normal lg:whitespace-nowrap">
              {line1}
            </span>
            {line2 && (
              <span className="block whitespace-normal lg:whitespace-nowrap  lg:mt-[10px]">
                {line2}
              </span>
            )}
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
