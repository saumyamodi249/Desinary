import { Link } from "react-router-dom";
import { ctaBanner, footer } from "../../data/Common";
import { motion } from "motion/react";
import { FaLinkedinIn } from "react-icons/fa";
import {
  FOOTER_REVEAL_MOTION,
  FOOTER_BUTTON_MOTION,
  getFooterItemMotion,
} from "../../animation/Common";
import { useQuickLink } from "../../hooks/Common";

export default function Footer() {
  const handleQuickLink = useQuickLink();
  const reveal = FOOTER_REVEAL_MOTION;

  return (
    <footer className="w-full">

      <div className="bg-[var(--theme-bg-Footer)] px-4 md:px-10 lg:px-[120px] py-10 md:py-12 lg:py-[60px] text-center">

        <motion.h2
          initial={reveal.initial}
          whileInView={reveal.whileInView}
          viewport={reveal.viewport}
          transition={{
            ...reveal.transition,
            delay: 0,
          }}
          className="mx-auto text-center font-[Poppins] text-2xl md:text-4xl lg:text-5xl font-semibold text-[var(--theme-Footer-text)]"
        >
          {ctaBanner.title}
        </motion.h2>

        <motion.p
          initial={reveal.initial}
          whileInView={reveal.whileInView}
          viewport={reveal.viewport}
          transition={{
            ...reveal.transition,
            delay: 0.12,
          }}
          className="mx-auto mt-3 max-w-[340px] md:max-w-xl text-center font-[Poppins] text-[12px] md:text-[14px] font-normal leading-relaxed md:leading-[180%] text-[var(--theme-Footer-text-small)]"
        >
          {ctaBanner.description}
        </motion.p>

        <motion.button
          initial={reveal.initial}
          whileInView={reveal.whileInView}
          viewport={reveal.viewport}
          transition={{
            ...reveal.transition,
            delay: 0.24,
          }}
          {...FOOTER_BUTTON_MOTION}
          className="mt-8 rounded-md bg-[var(--theme-btn-bg)] px-6 py-3 font-[Poppins] text-[14px] font-normal text-[var(--theme-white)] hover:bg-[var(--theme-btn-bg)]"
        >
          {ctaBanner.ctaLabel}
        </motion.button>

      </div>

      <div className="bg-black text-[var(--theme-footer-body-text)]">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 lg:grid-cols-4 gap-8 md:gap-10 px-4 md:px-10 lg:px-[120px] py-12 md:py-14 text-center lg:text-left">

          <motion.div
            initial={reveal.initial}
            whileInView={reveal.whileInView}
            viewport={reveal.viewport}
            transition={{
              ...reveal.transition,
              delay: 0,
            }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <Link to="/" className="inline-block mx-auto lg:mx-0">
              <img
                src="/navbar/Logo_white.svg"
                alt="Desinary"
                className="h-auto w-[150px] lg:w-[135px] mx-auto lg:mx-0"
              />
            </Link>

            <p className="mt-4 md:mt-5 max-w-[280px] md:max-w-md lg:max-w-xs font-[Poppins] font-normal text-[12px] text-[var(--theme-white)] text-center lg:text-left mx-auto lg:mx-0 leading-relaxed">
              {footer.tagline}
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-6 lg:gap-3 rounded-[50px] p-[10px] mt-4 md:mt-5">
              {footer.socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  {...getFooterItemMotion(social.delay, {
                    y: 35,
                    duration: 0.7,
                    hoverY: -3,
                  })}
                  className="flex items-center justify-center text-white"
                >
                  {social.iconType === "linkedin" ? (
                    <FaLinkedinIn className="h-8 w-8" />
                  ) : (
                    <img
                      src={social.icon}
                      alt={social.label}
                      className="h-8 w-8"
                    />
                  )}
                </motion.a>

              ))}
            </div>

          </motion.div>

          <motion.div
            initial={reveal.initial}
            whileInView={reveal.whileInView}
            viewport={reveal.viewport}
            transition={{
              ...reveal.transition,
              delay: 0.12,
            }}
            className="flex flex-col items-center text-center lg:block lg:text-left"
          >
            <h3 className="mb-4 md:mb-5 font-[Poppins] text-[20px] font-medium text-center lg:text-left text-[var(--theme-white)]">
              Quick Links
            </h3>

            <ul className="space-y-3 md:space-y-4 lg:space-y-6 font-[Poppins] text-[12px] md:text-[14px] font-normal text-center lg:text-left">
              {footer.quickLinks.map((l, index) => (
                <motion.li
                  key={l.label}
                  {...getFooterItemMotion(0.28 + index * 0.08)}
                >
                  <Link
                    to={l.href}
                    onClick={(e) => handleQuickLink(e, l.href)}
                    className="text-[12px] font-normal text-[var(--theme-white)] transition hover:text-white hover:underline"
                  >
                    {l.label}
                  </Link>

                </motion.li>

              ))}
            </ul>

          </motion.div>

          <motion.div
            initial={reveal.initial}
            whileInView={reveal.whileInView}
            viewport={reveal.viewport}
            transition={{
              ...reveal.transition,
              delay: 0.24,
            }}
            className="flex flex-col items-center text-center lg:block lg:text-left"
          >
            <h3 className="mb-4 md:mb-5 font-[Poppins] text-[20px] font-medium text-center lg:text-left text-[var(--theme-white)]">
              Contact
            </h3>

            <ul className="space-y-3.5 md:space-y-4 lg:space-y-6 font-[Poppins] text-[12px] font-normal flex flex-col items-center lg:block">
              {footer.contactItems.map((item) => (
                <motion.li
                  key={item.key}
                  {...getFooterItemMotion(item.delay)}
                  className={item.liClassName}
                >
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={item.linkClassName}
                  >
                    <img
                      src={item.icon}
                      alt={item.alt}
                      className={item.iconClassName}
                    />
                    <div className={`inline ${item.textClassName}`}>{item.text}</div>

                  </a>

                </motion.li>

              ))}
            </ul>

          </motion.div>

          <motion.div
            initial={reveal.initial}
            whileInView={reveal.whileInView}
            viewport={reveal.viewport}
            transition={{
              ...reveal.transition,
              delay: 0.36,
            }}
            className="flex flex-col items-center text-center lg:block lg:text-left"
          >
            <h3 className="mb-4 md:mb-5 font-[Poppins] text-[20px] font-medium text-center lg:text-left text-[var(--theme-white)]">
              Newsletter
            </h3>

            <p className="mb-6 md:mb-5 max-w-[320px] md:max-w-xl lg:max-w-sm font-[Poppins] text-[12px] font-normal leading-[180%] text-center lg:text-left mx-auto lg:mx-0 text-[var(--theme-white)]">
              {footer.newsletter.description}
            </p>

            <motion.form
              onSubmit={(e) => e.preventDefault()}
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex h-[52px] w-full max-w-xs md:max-w-[420px] lg:max-w-none mx-auto lg:mx-0 items-center overflow-hidden rounded-lg bg-white"
            >
              <input
                type="email"
                placeholder={footer.newsletter.placeholder}
                className="w-full bg-transparent px-5 font-[Poppins] text-[15px] text-black placeholder-[var(--theme-footer-placeholder)] outline-none"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-full w-[55px] shrink-0 items-center justify-center"
              >
                <img
                  src="/navbar/mess.svg"
                  alt="Subscribe"
                  className="h-18 w-22"
                />
              </button>

            </motion.form>

          </motion.div>

        </div>

      </div>

    </footer>

  );
}
