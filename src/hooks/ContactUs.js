// ============================================================
// src/hooks/ContactUs.js — custom hooks for ContactUs page.
// ============================================================

import { useState } from "react";
import { INITIAL_CONTACT_FORM, validateContactForm } from "../utils/ContactUs";

export function useContactForm() {
  const [formData, setFormData] = useState(INITIAL_CONTACT_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(false);

    const nextErrors = validateContactForm(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    console.log("Contact form submitted:", formData);
    setFormData(INITIAL_CONTACT_FORM);
    setErrors({});
    setSubmitted(true);
  };

  return {
    formData,
    errors,
    submitted,
    handleFieldChange,
    handleSubmit,
  };
}
