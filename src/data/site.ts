export type PaletteName =
  | "slate"
  | "forest"
  | "sunset"
  | "violet"
  | "rose"
  | "ocean"
  | "mono";

export type StyleName = "soft" | "flat";

export interface NavLinkItem {
  id: string;
  nav: string;
  show: boolean;
}

export interface GlanceItem {
  icon: string;
  label: string;
  value: string;
  href: string;
}

export interface TimelineItem {
  title: string;
  org: string;
  dates: string;
  logo?: string;
  bullets: string[];
  tags?: string[];
}

export interface ProjectLink {
  type: "demo" | "source";
  label: string;
  url: string;
}

export interface ProjectItem {
  featured: boolean;
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: ProjectLink[];
}

export interface SocialItem {
  icon: string;
  label: string;
  url: string;
}

export const PALETTES: PaletteName[] = [
  "slate",
  "forest",
  "sunset",
  "violet",
  "rose",
  "ocean",
  "mono",
];

export const STYLES: StyleName[] = ["soft", "flat"];

export const SITE = {
  theme: {
    palette: "ocean" as PaletteName,
    style: "soft" as StyleName,
    defaultMode: "auto" as "auto" | "light" | "dark",
    font: "system",
  },

  site: {
    url: "https://kameliaaptr.github.io/portofolio-kamelia/",
    title: "Kamelia Putri Abdullah — Data Analyst Portfolio",
    description:
      "ICT graduate focused on data analysis, business intelligence, and web development. Explore my projects, experience, and CV.",
    ogImage: "/assets/img/og-image.svg",
    locale: "en",
  },

  nav: {
    brand: "Kamelia",
    showThemeToggle: true,
    showDotRail: true,
    commandPalette: true,
  },

  hero: {
    statusText: "Open to data analyst opportunities",
    statusOpen: true,
    eyebrow: "Hi, my name is",
    name: "Kamelia Putri Abdullah",
    nameHighlight: "Abdullah",
    tagline:
      "ICT student at Asia e University with a Professional IT Certification from CCIT FTUI. I turn raw data into dashboards, models, and insights using Python, SQL, and Power BI, and I build web apps with PHP and CodeIgniter.",
    typewriter: true,
    primaryCta: { label: "View my projects", href: "#projects" },
    secondaryCta: { label: "About me", href: "#about" },
    cv: { show: true, label: "Download CV", file: "/assets/cv.pdf" },
    glanceTitle: "At a glance",
    glance: [
      {
        icon: "graduation",
        label: "Studying",
        value: "B.ICT · Asia e University",
        href: "#education",
      },
      {
        icon: "briefcase",
        label: "Experience",
        value: "IT Security Analyst Intern",
        href: "#experience",
      },
      {
        icon: "wrench",
        label: "Core tools",
        value: "Python · SQL · Power BI",
        href: "#skills",
      },
      {
        icon: "folder",
        label: "Projects",
        value: "7 projects",
        href: "#projects",
      },
    ] as GlanceItem[],
  },

  sections: [
    { id: "about", nav: "About", show: true },
    { id: "now", nav: "Focus", show: true },
    { id: "stats", nav: "Highlights", show: true },
    { id: "experience", nav: "Experience", show: true },
    { id: "education", nav: "Education", show: true },
    { id: "projects", nav: "Projects", show: true },
    { id: "skills", nav: "Skills", show: true },
    { id: "contact", nav: "Contact", show: true },
  ] as NavLinkItem[],

  about: {
    intro: "Data, dashboards, and a bit of code",
    photo: "/assets/img/portrait.jpg",
    photoAlt: "Portrait of Kamelia Putri Abdullah",
    paragraphs: [
      "I'm an undergraduate Information and Communication Technology student at Asia e University (GPA 3.56/4.00) and a graduate of the Professional IT Certification Program at CCIT, Faculty of Engineering, Universitas Indonesia.",
      "I have hands-on experience in data analysis, business intelligence, and project development through an internship and academic projects. I'm proficient in Python, SQL, Power BI, and Microsoft Excel, with strong analytical, problem-solving, and communication skills.",
      "I'm interested in using data-driven insights to support business decisions and improve processes.",
    ],
    interests: [
      "Data Analysis",
      "Business Intelligence",
      "Data Visualization",
      "Predictive Modeling",
      "Web Development",
      "Handball",
    ],
    quickFacts: [
      { label: "Education", value: "B.ICT, Asia e University" },
      { label: "GPA", value: "3.56 / 4.00" },
      { label: "Location", value: "Indonesia" },
      { label: "Email", value: "kameliaputri2521@gmail.com" },
    ],
  },

  now: {
    intro: "What I do",
    items: [
      {
        icon: "wrench",
        text: "Data analysis & predictive modeling: cleaning, EDA, time-series, clustering, and classification with Python, Pandas, and Scikit-learn.",
      },
      {
        icon: "folder",
        text: "Business intelligence: turning complex metrics into Power BI dashboards and clear summaries for non-technical stakeholders.",
      },
      {
        icon: "pen",
        text: "Web application development: requirements mapping and building PHP, CodeIgniter 4, and MySQL systems.",
      },
    ],
  },

  stats: {
    intro: "A few highlights",
    items: [
      { value: "3.56", label: "GPA out of 4.00" },
      { value: "7", label: "Projects built" },
      {
        value: "85.9%",
        label: "Random Forest accuracy on attack classification",
      },
      { value: "3", label: "Months as IT Security Analyst intern" },
    ],
  },

  experience: {
    intro: "Where I've worked and contributed",
    items: [
      {
        title: "Information Technology Security Analyst Intern",
        org: "PT Karya Siber Mandiri · Depok, Indonesia",
        dates: "Jun 2025 — Aug 2025",
        logo: "",
        bullets: [
          "Processed and analyzed extensive network security log datasets using Python and SQL to identify recurring attack patterns, operational anomalies, and potential system risks.",
          "Conducted hourly, daily, and weekly time-series analysis plus geospatial analysis to pinpoint peak attack windows and high-risk source regions.",
          "Built and evaluated a Random Forest classification model to automate threat classification and streamline incident detection.",
          "Translated technical security metrics into Power BI dashboards and executive summaries for non-technical stakeholders.",
        ],
        tags: [
          "Python",
          "SQL",
          "Power BI",
          "Random Forest",
          "Time-Series",
          "Geolocation",
        ],
      },
      {
        title: "Volunteer, D Futuro",
        org: "Event volunteer",
        dates: "",
        logo: "",
        bullets: [
          "Assisted speakers with presentation needs on stage and took responsibility for overall stage operations during the event.",
        ],
        tags: ["Teamwork", "Event Operations"],
      },
      {
        title: "Team Representative, Handball Bupati Cup Championship",
        org: "Achievement",
        dates: "2023",
        logo: "",
        bullets: [
          "Represented the team in the Handball Bupati Cup Championship.",
        ],
        tags: ["Teamwork", "Sportsmanship"],
      },
    ] as TimelineItem[],
  },

  education: {
    intro: "Where I studied",
    items: [
      {
        title: "Bachelor of Information Communication and Technology",
        org: "Asia e University (AeU), Malaysia",
        dates: "Since Jan 2023 · GPA 3.56 / 4.00",
        logo: "",
        bullets: [],
      },
      {
        title:
          "Professional IT Certification Program, Teknologi Informasi Ekonomi Syariah",
        org: "CEP-CCIT, Faculty of Engineering, Universitas Indonesia",
        dates: "Jul 2023 — Nov 2025",
        logo: "",
        bullets: [],
      },
    ] as TimelineItem[],
  },

  skills: {
    intro: "What I bring to the table",
    groups: [
      {
        name: "Business & Data Analytics",
        items: [
          "Data Analysis",
          "Business Insight Generation",
          "Data Visualization",
          "Predictive Modeling",
          "Data Cleaning",
          "Exploratory Data Analysis (EDA)",
          "Customer Segmentation",
          "Dashboard Development",
          "Requirements Gathering",
          "Business Process Mapping",
          "Process Documentation",
          "Business Research",
        ],
      },
      {
        name: "Technical & Tools",
        items: [
          "Python",
          "SQL (MySQL)",
          "Power BI",
          "RStudio",
          "Microsoft Excel (Pivot, VLOOKUP/XLOOKUP)",
          "PHP",
          "HTML",
          "CodeIgniter 4",
          "Google Workspace",
          "Microsoft Office",
          "Report Writing",
        ],
      },
      {
        name: "Soft Skills",
        items: [
          "Analytical Thinking",
          "Problem Solving",
          "Cross-functional Communication",
          "Stakeholder Management",
          "Time Management",
          "Team Collaboration",
          "Adaptability",
        ],
      },
    ],
  },

  projects: {
    filters: true,
    intro: "Data analytics and web development projects",
    items: [
      {
        featured: true,
        title: "Network Attack Analysis & Trend Mapping",
        description:
          "Final project on an industry-based dataset (Kres.id). Cleaned and enriched large network logs with time features and GeoLite2 geolocation, clustered attack sources with DBSCAN, and classified attack types with a Random Forest model (85.9% accuracy). Results feed an interactive Leaflet dashboard with filters, charts, and a source map; Indonesia, the United States, and Singapore are the top source countries.",
        image: "/assets/img/proj-attack.jpg",
        tags: ["Data Analysis", "Machine Learning", "Python", "Power BI"],
        links: [
          { type: "demo", label: "Live dashboard", url: "" },
          { type: "source", label: "Source code", url: "" },
        ],
      },
      {
        featured: false,
        title: "ELS Store — Game Top-Up Web App",
        description:
          "A game top-up store built with CodeIgniter 4 and MySQL. Includes registration, login, and email password reset, checkout with Midtrans payments, order history, and an admin panel to manage games, products, banners, payment methods, and orders.",
        image: "/assets/img/proj-els.jpg",
        tags: ["Web", "PHP"],
        links: [
          { type: "demo", label: "Open Website", url: "https://elstore-inky.vercel.app/" },
          { type: "source", label: "Source code", url: "" },
        ],
      },
      {
        featured: false,
        title: "Web-Based Financial Recording Application",
        description:
          "Analyzed transaction workflows to define requirements, then built a web app that records income and spending, summarizes totals with charts, and gives a clearer view of cash flow.",
        image: "/assets/img/proj-finance.jpg",
        tags: ["Web", "PHP"],
        links: [
          { type: "demo", label: "Open Website", url: "https://projectkamel-main.vercel.app/" },
          { type: "source", label: "Source code", url: "" },
        ],
      },
      {
        featured: false,
        title: "Web-Based Inventory Management System",
        description:
          "Mapped end-to-end inventory tracking workflows, defined functional requirements to resolve stock discrepancies, and built a centralized app for real-time stock monitoring to reduce stockout and overstock risk.",
        image: "/assets/img/proj-inventory.jpg",
        tags: ["Web", "PHP"],
        links: [
          { type: "demo", label: "Demo", url: "" },
          { type: "source", label: "Source code", url: "" },
        ],
      },
      {
        featured: false,
        title: "Food Nutrition Dashboard",
        description:
          "Cleaned a nutrition dataset of about 2,400 foods and 35 attributes (calories, macros, vitamins, minerals), then visualized it in a Power BI dashboard.",
        image: "/assets/img/proj-food.jpg",
        tags: ["Data Analysis", "Power BI"],
        links: [{ type: "source", label: "Dataset & report", url: "" }],
      },
      {
        featured: false,
        title: "Obesity Level Prediction Analysis",
        description:
          "Ran exploratory data analysis on lifestyle and demographic data to find the main risk factors behind obesity levels, then built and evaluated machine learning models to estimate individual health risk and suggest preventive actions.",
        image: "/assets/img/proj-ml.jpg",
        tags: ["Machine Learning", "Python"],
        links: [{ type: "source", label: "Source code", url: "" }],
      },
      {
        featured: false,
        title: "Customer Segmentation Analysis",
        description:
          "Applied K-Means clustering and RFM analysis to group customers by purchasing patterns, frequency, and demographics, then turned the segments into marketing recommendations for targeted campaigns and retention.",
        image: "/assets/img/proj-ml.jpg",
        tags: ["Machine Learning", "Python"],
        links: [{ type: "source", label: "Source code", url: "" }],
      },
    ] as ProjectItem[],
  },

  contact: {
    intro: "Say hello",
    heading: "Let's connect",
    text: "I'm open to data analyst and business intelligence opportunities, and happy to talk about data, dashboards, or web projects.",
    email: "kameliaputri2521@gmail.com",
    emailButtonLabel: "Send me an email",
    form: false,
    formAction: "",
  },

  footer: {
    tagline: "Thanks for stopping by.",
    repo: { label: "", url: "" },
    showCredit: false,
  },

  social: [
    {
      icon: "linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com/in/kamelia-putri-1848bb362/",
    },
    { icon: "github", label: "GitHub", url: "" },
    { icon: "mail", label: "Email", url: "mailto:kameliaputri2521@gmail.com" },
  ] as SocialItem[],
};
