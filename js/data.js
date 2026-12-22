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
      "Electronics & Communication Engineering student crafting clean, responsive, and user-focused web experiences with HTML, CSS, and modern JavaScript.",

    // Replace these image paths when adding your own photos to assets/images/
    heroPortrait: "assets/images/hero-portrait.jpg",
    heroPortraitAlt: "Portrait of Pralay Halder",
    aboutPortrait: "assets/images/about-portrait.jpg",
    aboutPortraitAlt: "About portrait of Pralay Halder",

    // About Me section text
    aboutHeading: "About Me",
    aboutSubtitle: "Designing clean interfaces while engineering reliable code",
    aboutBio:
      "I'm an Electronics and Communication Engineering student currently learning frontend development and exploring full-stack web development. I enjoy building modern, responsive, and user-friendly websites using HTML, CSS, and JavaScript. I'm also improving my skills in Git and GitHub while working on real-world projects.",

    // Replace assets/cv/Pralay-Halder-CV.pdf with your own resume PDF (opens in a new tab)
    cvFilePath: "assets/cv/Pralay-Halder-CV.pdf",

    // Used for mailto fallback & footer copyright
    contactEmail: "pralay.halder@example.com",
    copyrightOwner: "Pralay Halder",
  },

  // 2. Hero Achievement Statistics (Placeholder milestones — update anytime)
  stats: [
    { value: "1+ Yr", label: "Experience" },
    { value: "06+", label: "Projects Completed" },
    { value: "03+", label: "Happy Clients" },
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

  // 4. Services Offered (4 cards in a 2x2 grid on desktop/tablet)
  services: [
    {
      title: "Frontend Development",
      iconClass: "fa-solid fa-laptop-code",
      description:
        "Building clean, structured websites with semantic HTML5, modern CSS3, and interactive JavaScript.",
    },
    {
      title: "Responsive Web Design",
      iconClass: "fa-solid fa-display",
      description:
        "Creating layouts that adapt smoothly across desktops, tablets, and mobile screens without clutter.",
    },
    {
      title: "Landing Page Development",
      iconClass: "fa-solid fa-layer-group",
      description:
        "Designing focused, fast-loading single-page websites with clear sections and smooth visual flow.",
    },
    {
      title: "Website Customization",
      iconClass: "fa-solid fa-sliders",
      description:
        "Updating existing pages, refining colors and typography, fixing layout bugs, and refreshing content.",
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
