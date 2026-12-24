/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION (Beginner-Friendly Editing File)
 * ============================================================================
 * Edit the values inside PORTFOLIO_DATA below to update your personal details,
 * portraits, CV path, social links, services, skills, and project details.
 * Save this file and refresh the browser to see your changes immediately.
 */

window.PORTFOLIO_DATA = {
  // 1. Personal Information & Branding
  personal: {
    brandName: "PRALAY",
    greeting: "Hi, I'm",
    fullName: "Pralay Halder",
    roleTitle: "Web Developer",
    heroBio:
      "Electronics & Communication Engineering student exploring the world of frontend development. Currently learning frontend technologies, strengthening my development skills, and building hands-on projects. Passionate about creating clean, responsive, and user-friendly web experiences while continuously growing as a developer.",

    // Replace these image paths when adding your own photos to assets/images/
    heroPortrait: "assets/images/hero-portrait.jpg",
    heroPortraitAlt: "Portrait of Pralay Halder",
    aboutPortrait: "assets/images/about-portrait.jpg",
    aboutPortraitAlt: "About portrait of Pralay Halder",

    // About Me section text
    aboutHeading: "A little about me",
    aboutBio:
      "I'm an Electronics and Communication Engineering student who likes building for the web. I started with HTML, CSS and JavaScript, and I care most about layouts that feel right on every screen. Alongside that I work with Arduino and ESP32 boards, so I enjoy projects where hardware and software meet. Right now I'm learning full-stack development and getting more comfortable with Git and GitHub.",

    // Replace assets/cv/Pralay-Halder-CV.pdf with your own resume PDF (opens in a new tab)
    cvFilePath: "assets/cv/Pralay-Halder-CV.pdf",

    // Used for mailto fallback & footer copyright
    contactEmail: "pralay.halder@example.com",
    copyrightOwner: "Pralay Halder",
  },

  // 2. Hero "right now" list (plain facts, no made-up numbers)
  stats: [
    { label: "Studying", value: "Electronics & Communication Engineering" },
    { label: "Building", value: "Expense Tracker, live on Vercel" },
    { label: "Learning", value: "Full-stack development" },
  ],

  // 3. Social Media Links
  // Set `url` to your real profile URL (e.g. "https://github.com/yourusername").
  // While `url` is empty "", clicking shows a helpful setup reminder instead of a broken link.
  socialLinks: [
    {
      name: "GitHub",
      iconClass: "fa-brands fa-github",
      url: "https://github.com/pralay24",
      ariaLabel: "GitHub profile",
    },
    {
      name: "LinkedIn",
      iconClass: "fa-brands fa-linkedin-in",
      url: "https://www.linkedin.com/in/pralay-halder-66910238a/",
      ariaLabel: "LinkedIn profile",
    },
    {
      name: "Instagram",
      iconClass: "fa-brands fa-instagram",
      url: "https://www.instagram.com/pralay_.h/?hl=en",
      ariaLabel: "Instagram profile",
    },
    {
      name: "Spotify",
      iconClass: "fa-brands fa-spotify",
      url: "https://open.spotify.com/playlist/5cL2c993tp3wv1XMGZoFcA?si=cvresRImRRy-nxYDs_cRqw",
      ariaLabel: "Spotify playlist",
    },
  ],

  // 4. Services Offered (6 cards: 3 columns desktop, 2 tablet, 1 mobile)
  services: [
    {
      title: "Frontend Web Development",
      iconClass: "fa-solid fa-laptop-code",
      description:
        "Clean, semantic, maintainable interfaces built with HTML5, modern CSS, and JavaScript.",
      tags: ["HTML5", "CSS3", "Semantic UI"],
    },
    {
      title: "Responsive Web Design",
      iconClass: "fa-solid fa-mobile-screen-button",
      description:
        "Layouts that adapt gracefully across desktops, tablets, and phones without clutter.",
      tags: ["Mobile-first", "Flexbox", "Grid"],
    },
    {
      title: "JavaScript Development",
      iconClass: "fa-brands fa-js",
      description:
        "Interactive features, dynamic content, and smooth behavior written in clean vanilla JavaScript.",
      tags: ["ES6+", "DOM", "Interactivity"],
    },
    {
      title: "UI/UX Design",
      iconClass: "fa-solid fa-pen-ruler",
      description:
        "Thoughtful visual hierarchy, typography, and spacing that make interfaces feel clear and polished.",
      tags: ["Layout", "Typography", "Usability"],
    },
    {
      title: "Website Optimization",
      iconClass: "fa-solid fa-gauge-high",
      description:
        "Faster load times, tidier code, and better accessibility for a smoother experience.",
      tags: ["Speed", "A11y", "SEO"],
    },
    {
      title: "Full-Stack Development",
      iconClass: "fa-solid fa-layer-group",
      description:
        "Extending my frontend foundation with server-side logic, databases, and APIs.",
      tags: ["Backend", "Databases", "APIs"],
      learning: true,
    },
  ],

  // 5. Skills (Circular progress indicators)
  skills: [
    {
      name: "HTML",
      percentage: 100,
      iconClass: "fa-brands fa-html5",
    },
    {
      name: "CSS",
      percentage: 90,
      iconClass: "fa-brands fa-css3-alt",
    },
    {
      name: "JavaScript",
      percentage: 75,
      iconClass: "fa-brands fa-js",
    },
    {
      name: "Python",
      percentage: 25,
      iconClass: "fa-brands fa-python",
    },
    {
      name: "Git & GitHub",
      percentage: 70,
      iconClass: "fa-brands fa-git-alt",
    },
  ],

  // 6. Project Filter Categories
  projectFilters: [
    "All",
    "Web Development",
  ],

  // 7. Projects
  projects: [
    {
      id: "expense-tracker",
      title: "Expense Tracker",
      category: "Web Development",
      image: "assets/images/expense-tracker.svg",
      description:
        "A simple and responsive web application for tracking daily expenses—record amounts in Indian Rupees (₹) with dates and review spending in one place.",
      techStack: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://expense-tracker-pralay24.vercel.app",
      githubUrl: "https://github.com/pralay24/expense-tracker_",
      isPlaceholder: false,
    },
  ],

  // 8. GitHub Contributions Configuration
  github: {
    username: "pralay24",
    profileUrl: "https://github.com/pralay24",
    displayName: "Pralay Halder",
    fallbackStats: {
      totalContributions: 4,
      publicRepos: 1,
    },
    fallbackContributions: {
      "2026-08-13": 1,
      "2026-12-19": 3,
    },
    snapshotEndDate: "2026-12-22",
  },

  // 9. Contact Form Backend Configuration (Optional)
  // To send real emails later, paste a Formspree or Web3Forms endpoint URL below.
  // While empty, the form validates all fields and displays a clear demo notice.
  contact: {
    formEndpoint: "",
  },
};
