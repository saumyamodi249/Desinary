// ============================================================
// src/utils/ContactUs.js — validation & styling helpers for ContactUs.
// ============================================================

export const FIRST_NAME_REGEX = /^[a-zA-Z0-9]+$/;
export const LAST_NAME_REGEX = /^[a-zA-Z]+$/;
export const EMAIL_SHAPE_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^\d{10}$/;

export const INITIAL_CONTACT_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

export function validateContactForm(formData) {
  const nextErrors = {};

  if (!formData.firstName.trim()) {
    nextErrors.firstName = "First name is required";
  } else if (!FIRST_NAME_REGEX.test(formData.firstName.trim())) {
    nextErrors.firstName = "First name can contain only letters and numbers";
  }

  if (!formData.lastName.trim()) {
    nextErrors.lastName = "Last name is required";
  } else if (!LAST_NAME_REGEX.test(formData.lastName.trim())) {
    nextErrors.lastName = "Last name can contain only letters";
  }

  if (!formData.email.trim()) {
    nextErrors.email = "Email is required";
  } else if (!EMAIL_SHAPE_REGEX.test(formData.email.trim())) {
    nextErrors.email = "Enter a valid email address";
  }

  if (!formData.phone.trim()) {
    nextErrors.phone = "Phone number is required";
  } else if (!PHONE_REGEX.test(formData.phone.trim())) {
    nextErrors.phone = "Phone number must contain exactly 10 digits";
  }

  if (!formData.message.trim()) {
    nextErrors.message = "Please tell us how we can help";
  }

  return nextErrors;
}

export const CONTACT_BASE_INPUT_CLASSES =
  "w-full rounded-md border bg-transparent py-[9px] lg:py-[8px] text-sm font-normal text-[var(--theme-Contact-Form-title)] placeholder:text-[var(--theme-Contact-Form-description)] outline-none transition-colors hover:!border-[var(--theme-Contact-Form-description-border-hover)] focus:border-[var(--theme-Contact-org)]";

export function getContactBorderClasses(hasError) {
  return hasError
    ? "border-[var(--theme-error)]"
    : "border-[var(--theme-Contact-Form-description-border)]";
}
