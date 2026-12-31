export const ContactUs = {
  intro: {
    heading: "Contact ",
    headingAccent: "Us",
    description:
      "We’re more than just a platform, we’re your partners in creating thoughtful, functional, and beautiful spaces. Whether you’re a new user curious about how Desinary works, a current customer needing support, or a brand looking to collaborate, we’re here and happy to connect.",
    email: "desinary.info@gmail.com",
    phone: "+91 8630278040 , +91 8408080201",
  },

  blocks: [
    {
      title: "Customer Support",
      description:
        "Design should never feel overwhelming and neither should asking for help. Our friendly and responsive support team is here to guide you through every part of your interior design journey. From understanding your layout options to helping you navigate product selections or service upgrades, we’re committed to making your experience seamless, stress-free, and satisfying.",
    },
    {
      title: "Feedback & Suggestion",
      description:
        "At Desinary, we’re always learning and evolving and your voice plays a big part in that. If you have thoughts, ideas, or suggestions that could help us improve your experience, we’d love to hear from you. Whether it’s about design features, usability, vendor support, or anything in between, your input helps us build better, smarter, and more human-centered spaces for you and for everyone.",
    },
  ],

  form: {
    heading: "Get In Touch",
    description:
      "Reach out to us anytime, we’ll get back to you as quickly as possible.",
    messageMaxLength: 120,
    allowedEmailDomains: ["gmail.com", "outlook.in", "yahoo.com", "yahoo.in"],
    nameFields: [
      { name: "firstName", type: "text", placeholder: "First Name" },
      { name: "lastName", type: "text", placeholder: "Last Name" },
    ],
    contactFields: [
      { name: "email", type: "email", placeholder: "Email Address", icon: "mail" },
      { name: "phone", type: "tel", placeholder: "Phone Number", icon: "phone" },
    ],
  },
};

export const Location = {
  intro: {
    heading: "Our ",
    headingAccent: "Location",
    subtitle: "We’re proudly digital and available worldwide",
    description:
      "Desinary is an online-first platform, which means you can access our interior design solutions from anywhere, at any time. Whether you're designing your first home or refreshing your space, we're just a click away—ready to help you create interiors that reflect your style and fit your life.",
    mapImage: "/ContactUs/map.svg",
    mapAlt: "Desinary offices marked on a world map",
  },

  branches: [
    {
      name: "We’re proudly digital and available worldwide",
      lines: [
        "Desinary is an online-first platform, which means you can access our interior design solutions from anywhere, at any time. Whether you're designing your first home or refreshing your space, we're just a click away—ready to help you create interiors that reflect your style and fit your life.",
      ],
    },
  ],
};
