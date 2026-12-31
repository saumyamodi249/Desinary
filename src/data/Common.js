// ============================================================
// src/data/Common.js — shared navigation, CTA banner, and footer data.
// ============================================================

/** @type {Array<{ label: string, href: string }>} */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const ctaBanner = {
  title: "Ready to Transform Your Space?",
  description:
    "Join thousands of satisfied clients who have discovered the power of AI-driven interior design with Desinary.",
  ctaLabel: "Start Your Design Journey",
};

export const footer = {
  tagline: "AI-powered interior design solutions from modern living spaces",
  socials: [
    { label: "Facebook", icon: "facebook" },
    { label: "Instagram", icon: "instagram" },
    { label: "X", icon: "x" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  contact: {
    address: "Office 357, Block D Business Avenue Ahmedabad",
    phone: "+91 8630278040 , +91 8408080201",
    email: "desinary.info@gmail.com",
  },
  newsletter: {
    description:
      "Join a growing community of design-forward thinkers who trust Desinary to transform their spaces with AI-powered interior design.",
    placeholder: "E-mail",
  },
};
