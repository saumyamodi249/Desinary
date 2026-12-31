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
    {
      label: "Facebook",
      href: "https://www.facebook.com/people/Desinary/61577718226747/?mibextid=wwXIfr&rdid=PDvHYzdGXLxKcdU5&share_url=https%253A%252F%252Fwww.facebook.com%252Fshare%252F168ausrecq%252F%253Fmibextid%253DwwXIfr&checkpoint_src=any",
      icon: "/navbar/facebook.svg",
      delay: 0.28,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/desinary.ai/",
      icon: "/navbar/ig.svg",
      delay: 0.38,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/desinary",
      iconType: "linkedin",
      delay: 0.48,
    },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  contactItems: [
    {
      key: "location",
      href: "https://www.google.com/maps",
      external: true,
      icon: "/navbar/location.svg",
      alt: "Location",
      text: "Office 357, Block D Business Avenue Ahmedabad",
      liClassName: "hidden lg:block",
      linkClassName:
        "flex items-start gap-4 text-[var(--theme-white)] transition hover:opacity-80",
      iconClassName: "mt-1 h-5 w-5 shrink-0",
      textClassName: "",
      delay: 0.38,
    },
    {
      key: "phone",
      href: "tel:+918630278040,+918408080201",
      external: false,
      icon: "/navbar/telephone.svg",
      alt: "Telephone",
      text: "+91 8630278040 , +91 8408080201",
      liClassName: "flex justify-center lg:block",
      linkClassName:
        "flex items-center gap-3.5 md:gap-4 justify-center lg:justify-start text-[var(--theme-white)] transition hover:opacity-80 text-[12px] md:text-[14px] font-normal",
      iconClassName: "h-6 w-6 md:h-5 md:w-5 shrink-0",
      textClassName: "text-[12px] md:text-[14px] font-normal",
      delay: 0.48,
    },
    {
      key: "email",
      href: "mailto:desinary.info@gmail.com",
      external: false,
      icon: "/navbar/mail.svg",
      alt: "Email",
      text: "desinary.info@gmail.com",
      liClassName: "flex justify-center lg:block",
      linkClassName:
        "flex items-center gap-3.5 md:gap-4 justify-center lg:justify-start text-[var(--theme-white)] transition hover:opacity-80 text-[12px] font-normal",
      iconClassName: "h-6 w-6 md:h-5 md:w-5 shrink-0",
      textClassName: "text-[12px] font-normal",
      delay: 0.58,
    },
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
