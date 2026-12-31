import React from "react";
import { ContactUs } from "../../data/ContactUs";
import { useContactForm } from "../../hooks/ContactUs";
import {
  CONTACT_BASE_INPUT_CLASSES as baseInputClasses,
  getContactBorderClasses as borderClasses,
} from "../../utils/ContactUs";

import { MdOutlineMailOutline } from "react-icons/md";
import { AiOutlinePhone } from "react-icons/ai";

const Contact = () => {
  const { formData, errors, submitted, handleFieldChange, handleSubmit } =
    useContactForm();

  return (
    <section className="w-full bg-[var(--theme-Contact-bg)] transition-colors duration-300">
      <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-10 md:gap-14 lg:gap-[115px] px-4 md:px-10 lg:px-[120px] pt-10 md:pt-14 lg:pt-[90px] pb-12 md:pb-16 lg:pb-[91px] lg:flex-row">

        <div className="flex w-full flex-1 flex-col gap-8 md:gap-10 lg:gap-16 py-0 lg:py-[9.5px]">

          <div className="text-center lg:text-left">
            <h2 className="mb-4 lg:mb-8 text-2xl md:text-[36px] lg:text-5xl font-semibold text-[var(--theme-Contact-title)]">
              {ContactUs.intro.heading}
              <div className="inline text-[var(--theme-Contact-org)]">
                {ContactUs.intro.headingAccent}
              </div>

            </h2>

            <p className="mb-3 max-w-[620px] lg:max-w-[340px] mx-auto lg:mx-0 text-[12px] md:text-[12px] lg:text-sm font-normal leading-[180%] text-[var(--theme-Contact-description)]">
              {ContactUs.intro.description}
            </p>

            <a
              className="mb-2 block w-fit mx-auto lg:mx-0 text-xs lg:text-sm font-normal text-[var(--theme-Contact-description)] underline-offset-1 transition-colors hover:underline"
              href={`mailto:${ContactUs.intro.email}`}
            >
              {ContactUs.intro.email}
            </a>

            <p className="block w-full text-center lg:text-left text-xs lg:text-sm font-normal text-[var(--theme-Contact-description)]">
              {ContactUs.intro.phone}
            </p>

          </div>

          <div className="grid w-full lg:w-fit grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-[29px]">
            {ContactUs.blocks.map((block) => (
              <div key={block.title} className="text-center md:text-left">
                <h3 className="mb-2 text-[16px] lg:text-xl font-medium text-[var(--theme-Contact-title)]">
                  {block.title}
                </h3>

                <p className="max-w-[420px] lg:max-w-[333px] mx-auto md:mx-0 text-[12px] md:text-[12px] lg:text-sm font-normal leading-relaxed text-[var(--theme-Contact-description)]">
                  {block.description}
                </p>

              </div>

            ))}
          </div>

        </div>

        <div className="w-full flex-1 max-w-[480px] md:max-w-[540px] lg:max-w-[460px] mx-auto lg:mx-0">

          <form
            className="rounded-xl lg:rounded-md border border-[var(--theme-Contact-Form-border)] bg-[var(--theme-Contact-bg-card)] p-6 md:p-8 lg:p-4 shadow-sm lg:shadow-none min-h-auto lg:min-h-[530px]"
            onSubmit={handleSubmit}
            noValidate
          >

            <h3 className="mb-1 text-[20px] lg:text-[32px] font-medium text-center text-[var(--theme-Contact-Form-title)]">
              {ContactUs.form.heading}
            </h3>

            <p className="mb-6 text-[12px] md:text-[12px] lg:text-sm font-normal text-center text-[var(--theme-Contact-Form-description)]">
              {ContactUs.form.description}
            </p>

            <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:gap-1">
              {ContactUs.form.nameFields.map((field) => (
                <div key={field.name} className="flex-1">
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleFieldChange(field.name)}
                    className={`${baseInputClasses} ${borderClasses(
                       errors[field.name],
                     )} px-3.5`}
                  />

                  {errors[field.name] && (
                    <p className="mt-1.5 text-sm text-[var(--theme-error)]">
                      {errors[field.name]}
                    </p>

                  )}
                </div>

              ))}
            </div>

            {ContactUs.form.contactFields.map((field) => (
              <div key={field.name} className="mb-4">
                <div className="relative flex items-center">
                  {field.icon === "mail" ? (
                    <MdOutlineMailOutline className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--theme-Contact-Form-description)]" />
                  ) : (
                    <AiOutlinePhone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--theme-Contact-Form-description)]" />
                  )}

                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleFieldChange(field.name)}
                    className={`${baseInputClasses} ${borderClasses(
                       errors[field.name],
                     )} pl-11 pr-3.5`}
                  />
                </div>

                {errors[field.name] && (
                  <p className="mt-1.5 text-sm text-[var(--theme-error)]">
                    {errors[field.name]}
                  </p>

                )}
              </div>

            ))}

            <div className="relative mb-4">

              <textarea
                placeholder="How can we help?"
                value={formData.message}
                maxLength={ContactUs.form.messageMaxLength || 120}
                onChange={handleFieldChange("message")}
                className={`${baseInputClasses} ${borderClasses(
                   errors.message,
                 )} px-3.5 h-[111px] pb-6 resize-none overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
              />

              <div className="inline pointer-events-none absolute bottom-2 right-3 text-xs text-[var(--theme-counter-text)]">
                {formData.message.length}/{ContactUs.form.messageMaxLength || 120}
              </div>

              {errors.message && (
                <p className="mt-1.5 text-sm text-[var(--theme-error)]">
                  {errors.message}
                </p>

              )}
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-md lg:rounded-sm bg-[var(--theme-Contact-Form-button)] py-3 lg:py-3.5 text-[16px] font-medium text-white transition-opacity hover:opacity-90"
            >
              Submit
            </button>

            {submitted && (
              <p className="mt-3.5 text-sm text-green-700">
                Thanks — we've received your message.
              </p>
            )}

          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
