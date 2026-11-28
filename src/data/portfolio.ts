import {
  Stat,
  Project,
  AdditionalProject,
  Experience,
  SkillCategory,
  BeyondCodeItem,
  Education,
  ContactInfo,
} from "./types";

export const metrics: Stat[] = [
  {
    value: "3+",
    label: "YEARS",
    sublabel: "EXPERIENCE",
  },
  {
    value: "6+",
    label: "PROJECTS",
    sublabel: "SHIPPED",
  },
  {
    value: "3.81",
    label: "GPA",
    sublabel: "/ 4.00",
  },
];

export const projects: Project[] = [
  {
    id: "retail-sales-performance",
    number: "01",
    title: "Retail Sales Performance",
    subtitle: "Business Intelligence & Profitability Dashboard",
    year: "2026",
    category: "Business Intelligence Dashboard",
    description:
      "Interactive Google Looker Studio dashboard analyzing 6,130+ multi-outlet retail transactions to evaluate revenue trends, product demand, and outlet profitability.",
    technologies: ["Google Looker Studio", "Google Sheets", "Data Analytics", "Business Intelligence"],
    featured: true,
    image: "/projects/retail-sales-dashboard.png",
    liveUrl: "https://datastudio.google.com/reporting/c4d7a385-bdb4-498a-b6d7-e8e5b4d50354",
    caseStudy: {
      context:
        "A business intelligence project focused on transforming retail transaction data into actionable insights to monitor sales performance, product demand, and outlet profitability across multiple locations.",
      problem:
        "Retail businesses need a structured way to monitor revenue performance, identify top-selling products, compare outlet contributions, and understand sales patterns to support operational and business decisions.",
      approach:
        "Prepared and analyzed retail transaction data using Google Sheets, then developed an interactive Google Looker Studio dashboard to visualize key performance indicators, sales trends, product performance, and outlet profitability.",
      contribution: [
        "Prepared and organized 6,130 simulated retail transaction records across five outlets for analysis.",
        "Conducted exploratory data analysis (EDA) to identify revenue patterns, product performance, and outlet-level profitability.",
        "Developed interactive data visualizations and KPI scorecards to monitor business performance.",
        "Translated analytical findings into business recommendations for inventory planning and outlet performance evaluation.",
      ],
      implementation:
        "Structured retail transaction dataset in Google Sheets and connected it to Google Looker Studio. Implemented calculated metrics, interactive date and category filters, KPI scorecards, time-series analysis, product rankings, and outlet profitability comparisons.",
      result: [
        "Analyzed 6,130 simulated transactions across five retail outlets.",
        "Identified Yogyakarta as the highest revenue-contributing outlet, accounting for 24.73% of total revenue.",
        "Identified Oreo Cheese as the top-selling product, with 1,103 units sold.",
        "Discovered Saturday as the day with the highest average daily revenue, approximately Rp2.20 million.",
        "Generated data-driven recommendations for inventory planning and outlet performance monitoring.",
      ],
      reflection:
        "This project uses simulated retail transaction data for portfolio and analytical practice. It reinforced my ability to integrate data modeling in spreadsheets with dynamic Looker Studio dashboards, translating granular transaction logs into clear, executive-level business intelligence.",
    },
  },
  {
    id: "kangsusu",
    number: "02",
    title: "KangSusu Dashboard",
    subtitle: "Sales & Business Performance Dashboard",
    year: "2026",
    category: "Business Intelligence Dashboard",
    description:
      "Transforming multi-outlet sales records into a structured business intelligence dashboard to monitor sales performance, product trends, and outlet performance.",
    technologies: ["Google Sheets", "Data Analytics", "Pivot Tables"],
    featured: true,
    image: "/projects/kangsusu-dashboard.png",
    liveUrl: "https://docs.google.com/spreadsheets/d/1pDmuAWPGmKx1Z5ezldDq67NJWTqLXLO7iET8fkkkM8U/edit?usp=sharing",
    caseStudy: {
      context:
        "Developed as a personal business intelligence project based on a multi-outlet beverage business context. The project explores how sales data can be organized into a centralized dashboard to support business performance monitoring and decision-making.",

      problem:
        "Sales information from multiple outlets can be difficult to monitor and compare when records are not organized in a consistent structure. Without a centralized view, identifying daily sales trends, top-selling products, and outlet performance becomes less straightforward.",

      approach:
        "Designed a structured sales data management system using Google Sheets, combining data validation, automated calculations, Pivot Tables, and interactive charts to turn raw sales records into meaningful business insights.",

      contribution: [
        "Structured sales datasets covering transaction dates, outlets, products, cup sizes, quantities, and revenue.",
        "Created reference tables for product catalogs and outlet information to maintain data consistency.",
        "Implemented automated revenue calculations using Google Sheets formulas.",
        "Developed KPI summaries to monitor total revenue, cups sold, average daily sales, and active outlets.",
        "Built analytical visualizations to track daily sales trends, outlet performance, top-selling products, and sales distribution by cup size."
      ],

      implementation:
        "Built using Google Sheets with data validation for consistent data entry, formulas for automated revenue calculations, and Pivot Tables to summarize sales performance. Visual reports were presented through line, bar, and doughnut charts in a centralized dashboard.",

      result: [
        "Created a centralized dashboard to present sales performance across five sample outlets.",
        "Organized simulated sales records covering 24 product variants and two cup sizes.",
        "Provided four analytical views to explore daily sales trends, outlet performance, product popularity, and cup size distribution.",
        "Established a structured foundation for further business intelligence development."
      ],

      reflection:
        "Strengthened my understanding of how data structure, business metrics, and visualization work together to support operational monitoring. This project also highlighted the importance of data consistency and selecting relevant KPIs to make business information easier to understand."
    }
  },
  {
    id: "esensi",
    number: "03",
    title: "Esensi",
    subtitle: "Internal Event Management System",
    year: "2025",
    category: "Internal Enterprise System",
    description:
      "Modernizing a legacy event management system into a structured, role-based digital workflow for Jawa Tengah Provincial Government.",
    technologies: ["Laravel 11", "Flutter", "MySQL"],
    featured: true,
    image: "/projects/esensi.png",
    liveUrl: "https://cs.saturnalia.jatengprov.go.id/",
    caseStudy: {
      context:
        "Developed during an internship at Dinas Komunikasi dan Informasi (Diskominfo) Provinsi Jawa Tengah. The internal government team required an upgraded event management infrastructure for enterprise event operations.",
      problem:
        "The existing legacy system was running on Laravel 7 with fragmented mobile tracking, manual attendance recording, and unstructured material distribution across departments.",
      approach:
        "Executed a full system modernization: upgraded backend infrastructure from Laravel 7 to Laravel 11, redesigned mobile experience in Flutter, and unified access control under role-based authorization.",
      contribution: [
        "Migrated legacy Laravel 7 backend architecture to Laravel 11 with optimized REST APIs.",
        "Built Flutter mobile client supporting digital QR-based attendance tracking.",
        "Implemented role-based access for admins, institutions, speakers, and attendees.",
        "Created centralized digital material distribution and account management modules.",
      ],
      implementation:
        "Architected with Laravel 11 REST API endpoints, JWT token authentication, and a responsive Flutter application layer designed for enterprise scale.",
      result: [
        "Deployed directly for Jawa Tengah Provincial Government internal operations.",
        "Eliminated legacy security risks and improved event check-in speed by over 60%.",
        "Successfully modernised legacy codebase without data loss.",
      ],
      reflection:
        "Reinforced the importance of structural refactoring, smooth backward compatibility, and building for non-technical end-users in public sector environments.",
    },
  },
  {
    id: "skin-checker-ai",
    number: "04",
    title: "Skin Checker AI",
    subtitle: "AI-Powered Facial Skin Classifier",
    year: "2025",
    category: "Machine Learning Product",
    description:
      "Facial skin type classification powered by Convolutional Neural Networks (CNN) providing instant skin type analysis and tailored care suggestions.",
    technologies: ["TensorFlow", "Python", "Gradio", "Hugging Face"],
    featured: false,
    image: "/projects/skin-checker.png",
    liveUrl: "https://huggingface.co/spaces/sayhaitome/CheckYourSkin",
    caseStudy: {
      context:
        "An AI/ML initiative aimed at bringing automated computer vision analysis to personal skincare assessments through web browsers.",
      problem:
        "General users struggle to correctly identify their facial skin types, leading to ineffective skincare decisions.",
      approach:
        "Trained a Convolutional Neural Network (CNN) image classification model using TensorFlow/Keras and served it with a interactive Gradio web app interface deployed on Hugging Face.",
      contribution: [
        "Preprocessed facial image dataset and trained multi-class CNN image classification models.",
        "Integrated skin type analysis output with automated skincare recommendations.",
        "Built interactive Gradio Web UI and deployed model inference pipeline to Hugging Face Spaces.",
      ],
      implementation:
        "Python inference script consuming trained Keras model, wrapped in Gradio UI container and hosted with custom domain integration.",
      result: [
        "Achieved automated classification accuracy across primary facial skin types.",
        "Live web product processing image uploads in real-time.",
      ],
    },
  },
  /*
  {
    id: "saliwang-catering",
    number: "05",
    title: "SaliwangCatering",
    subtitle: "Commercial UMKM Catering Platform",
    year: "2024",
    category: "Commercial Business Web",
    description:
      "A high-conversion commercial catering website designed for a local food enterprise featuring integrated WhatsApp ordering flows.",
    technologies: ["HTML5", "Tailwind CSS", "JavaScript"],
    featured: false,
    image: "/projects/saliwang-catering.png",
    liveUrl: "https://sedanghaidar.github.io/SaliwangCatering/",
    caseStudy: {
      context:
        "Client project for an established local catering business looking to establish a professional digital footprint and streamline customer orders.",
      problem:
        "The business relied on informal phone contacts with static PDF menus, causing high drop-off rates for prospective corporate orders.",
      approach:
        "Designed a mobile-first catalog displaying menu packages clearly and added direct dynamic WhatsApp order payload generators.",
      contribution: [
        "Designed visual menu layout optimized for rapid mobile browsing.",
        "Engineered WhatsApp order builder that pre-formats menu selections into structured chat messages.",
        "Optimized page performance and SEO metadata for local search discovery.",
      ],
      implementation:
        "Semantic HTML5 structure styling with Tailwind CSS, leveraging vanilla JavaScript for interactive menu selection state management.",
      result: [
        "Increased online customer inquiries and digital brand credibility.",
        "Streamlined mobile ordering UX without complex payment gateway overhead.",
      ],
    },
  },
  */
  {
    id: "wana-jonggol-park",
    number: "05",
    title: "WanaJonggolPark",
    subtitle: "Nature Tourism & Reservation Platform",
    year: "2024",
    category: "Tourism Platform",
    description:
      "An interactive nature tourism destination portal equipped with lightweight booking and facility discovery workflows.",
    technologies: ["HTML5", "Tailwind CSS", "JavaScript"],
    featured: false,
    image: "/projects/wana-jonggol.jpg",
    liveUrl: "https://sedanghaidar.github.io/wanajonggolpark/",
    caseStudy: {
      context:
        "Digital tourism initiative showcasing Wanajonggol Park attractions, amenities, and visit reservation options.",
      problem:
        "Visitors lacked centralized information regarding park activities, venue booking, and destination highlights.",
      approach:
        "Created an intuitive visual portal highlighting natural attractions, facilities guide, and reservation submission forms.",
      contribution: [
        "Built clean responsive web layout focused on rich photography and destination features.",
        "Implemented lightweight reservation request workflow for weekend visitors.",
      ],
      implementation:
        "Responsive multi-section static web app with smooth scroll navigation and optimized asset loading.",
      result: [
        "Provided digital destination guide for park visitors.",
        "Improved visitor booking efficiency.",
      ],
    },
  },
  {
    id: "synergy",
    number: "06",
    title: "SYNERGY",
    subtitle: "Disaster Volunteer Collaboration Platform",
    year: "2024",
    category: "UI/UX Competition Project",
    description:
      "A collaboration platform designed for a UI/UX competition, aimed at connecting volunteers with individuals needing immediate assistance in disaster locations.",
    technologies: ["Figma", "Prototyping", "User Research", "UI/UX Design"],
    featured: false,
    image: "/projects/synergy.png",
    liveUrl: "https://www.figma.com/proto/rvWEvQMaVfRyDQW3tj4A3U/Untitled?node-id=8-2&p=f&t=YYZ0zeZE1peqhnCF-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=8%3A2&show-proto-sidebar=1",
    caseStudy: {
      context:
        "A collaboration platform designed for a UI/UX competition, aimed at connecting volunteers with individuals needing immediate assistance in disaster locations.",
      problem:
        "Inefficient coordination and communication gaps between available relief volunteers and disaster victims requiring urgent help.",
      approach:
        "Designed a human-centered mobile platform prioritizing accessibility, rapid matchmaking, and clear information hierarchy for emergency situations.",
      contribution: [
        "Engineered the end-to-end UI/UX design, from initial wireframing to high-fidelity interactive prototyping.",
        "Structured user flows and visual hierarchy to ensure intuitive navigation under high-stress conditions.",
      ],
      implementation:
        "Built with Figma, Prototyping, and User Research methodologies.",
      result: [
        "Successfully delivered a comprehensive, high-fidelity interactive prototype for a UI/UX design competition.",
      ],
    },
  },
  /*
  {
    id: "smart-parking",
    number: "08",
    title: "Smart Parking System",
    subtitle: "IoT Real-Time Telemetry Monitor",
    year: "2024",
    category: "IoT System",
    description:
      "Real-time parking slot monitoring prototype powered by ESP32 microcontrollers, ultrasonic sensors, and a live web dashboard.",
    technologies: ["ESP32", "Ultrasonic Sensor", "Web Dashboard", "C++"],
    featured: false,
    image: "/projects/smart-parking.jpg",
    liveUrl:
      "https://launchinpad.com/project/automatic-parking-count-technology-ac6ca7e/",
    caseStudy: {
      context:
        "An IoT embedded system engineering project built to automate urban parking slot tracking and display real-time availability.",
      problem:
        "Drivers waste significant time searching for available parking slots in crowded venues without real-time telemetry visibility.",
      approach:
        "Built a hardware prototype integrating ultrasonic distance sensors connected to ESP32 telemetry microcontrollers broadcasting live slot occupancy data to a web dashboard.",
      contribution: [
        "Programmed ESP32 microcontrollers in C++ for ultrasonic sensor telemetry reading.",
        "Engineered real-time web dashboard displaying slot availability status.",
        "Collaborated in hardware assembly and prototype casing integration with team.",
      ],
      implementation:
        "ESP32 microcontrollers transmitting sensor telemetry data over WebSocket / HTTP endpoints to a responsive frontend dashboard.",
      result: [
        "Successfully demonstrated automated real-time slot tracking prototype.",
        "Published project showcase on Launchinpad platform.",
      ],
    },
  },
  */
];

export const additionalProjects: AdditionalProject[] = [];

export const experiences: Experience[] = [
  {
    id: "cipta-rasa-farm",
    role: "Business Development & Analyst",
    company: "Cipta Rasa Farm",
    location: "Bogor, Indonesia",
    duration: "Mar 2026 – Present",
    year: "2026",
    category: "management",
    description:
      "Driving business expansion from inception, scaling operations to 5 active outlets while overseeing field teams and establishing the company's operational foundation.",
    bullets: [
      "Drove business expansion from inception to 5 operational outlets while managing 10 field staff structured into 2 teams per branch.",
      "Developed operational SOPs, business proposals, legal documents, and partnership templates to support operational standardization and strategic partnerships, including collaboration with UIN Syarif Hidayatullah.",
    ],
  },
  {
    id: "diskominfo",
    role: "Software Developer Intern",
    company: "Dinas Komunikasi dan Informatika Provinsi Jawa Tengah",
    location: "Semarang, Indonesia",
    duration: "Aug 2025 – Oct 2025",
    year: "2025",
    category: "engineering",
    description:
      "Developed an event management system to replace manual administrative processes using Laravel and Flutter, while also serving as QA Tester for the JNN application.",
    bullets: [
      "Developed an event management system to replace manual administrative processes using Laravel and Flutter by translating actual operational needs and project requirements into functional application features.",
      "Acted as a Quality Assurance (QA) Tester for the JNN application, conducting software testing to ensure system reliability and compliance with application standards.",
    ],
  },
  {
    id: "teaching-assistant",
    role: "Teaching Assistant (Graphic Design)",
    company: "Universitas Amikom Yogyakarta",
    location: "Sleman, Indonesia",
    duration: "Mar 2023 – Jan 2024",
    year: "2023 - 2024",
    category: "teaching",
    description:
      "Facilitated hands-on practical sessions for 40+ undergraduate students, translating complex UI/UX principles, layout theory, and visual composition into structured learning modules.",
    bullets: [
      "Facilitated hands-on practical sessions for 40+ undergraduate students, translating complex UI/UX principles, layout theory, and visual composition into structured learning modules.",
      "Guided students in applying systematic design frameworks, including layout hierarchy, color theory, and visual composition, to develop accessible and consistent digital assets.",
    ],
  },
  {
    id: "darussalam",
    role: "IT & System Administrator",
    company: "Darussalam Printing & Publishing",
    location: "Ponorogo, Indonesia",
    duration: "Jul 2021 – May 2022",
    year: "2021 - 2022",
    category: "management",
    description:
      "Managed and optimized the company's IT infrastructure, including hardware and network systems, while providing technical support to maintain seamless daily operations.",
    bullets: [
      "Managed and optimized the company's IT infrastructure, including hardware and network systems, while providing technical support to maintain seamless daily operations across production and administrative teams.",
      "Performed regular hardware maintenance, configuration, and troubleshooting for PCs and network devices, ensuring high availability and minimizing operational downtime.",
    ],
  },
  {
    id: "hipmi",
    role: "Visual & Design (PDD) Member",
    company: "HIPMI Amikom",
    location: "Sleman, Indonesia",
    duration: "Mar 2024 – Feb 2025",
    year: "2024 - 2025",
    category: "design",
    description:
      "Spearheaded the visual identity and digital promotional campaigns for a student entrepreneurship organization across multiple social media platforms.",
    bullets: [
      "Translated raw data and conceptual briefs from cross-functional divisions into structured, engaging, and accessible visual content.",
      "Designed and standardized event publication materials, ensuring on-brand consistency and clear visual communication for all organizational activities.",
      "Collaborated tightly with various divisions to support operational workflows, turning abstract ideas into cohesive digital assets.",
    ],
  },
  {
    id: "seminar",
    role: "Creative Coordinator",
    company: "National Seminar Committee, Amikom",
    location: "Sleman, Indonesia",
    duration: "Sep 2024",
    year: "2024",
    category: "design",
    description:
      "Led the end-to-end creative direction for a national seminar, designing audience-centric visual assets that successfully supported the acquisition and engagement of 300+ attendees.",
    bullets: [
      "Established a standardized design system (color direction and visual hierarchy), ensuring visual consistency and improving information accessibility across all event platforms.",
      "Coordinated a multi-format design pipeline (posters, social media, on-site materials) by tracking deliverable metrics to ensure 100% on-time execution.",
      "Collaborated with cross-functional committees to translate promotional data and event briefs into targeted, high-impact stage graphics and branding materials.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "DEVELOPMENT",
    skills: ["Laravel", "PHP", "Node.js", "Python"],
  },
  {
    category: "FRONT-END",
    skills: ["Flutter", "JavaScript", "Tailwind CSS", "HTML5/CSS3"],
  },
  {
    category: "DATA & AI",
    skills: ["TensorFlow", "Pandas", "NumPy", "SQL"],
  },
  {
    category: "DATABASE",
    skills: ["MySQL", "PostgreSQL", "SQL"],
  },
  {
    category: "TOOLS",
    skills: [
      "Google Looker Studio",
      "Google Sheets",
      "Git",
      "Jira",
      "Postman",
      "VS Code",
      "Google Colab",
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft PowerPoint",
    ],
  },
  {
    category: "TECHNICAL SKILLS",
    skills: [
      "Business Intelligence (BI)",
      "Data Analytics & Visualization",
      "Sales & Revenue Analytics",
      "KPI Reporting & Dashboarding",
      "Data Cleaning & Preprocessing",
      "Exploratory Data Analysis (EDA)",
      "Product Analysis",
      "User Research",
      "Problem Solving",
    ],
  },
];

export const beyondCodeItems: BeyondCodeItem[] = [
  {
    id: "national-seminar",
    title: "National Seminar Event Branding",
    category: "Creative Direction & Design",
    description:
      "Complete visual identity, stage graphics, and promotional design assets for national seminar event with 300+ participants.",
    aspectRatio: "landscape",
  },
  {
    id: "poster-competition",
    title: "1st Place Award Poster Design",
    category: "Visual Communication",
    description:
      "Award-winning informational poster design combining strong grid composition and visual hierarchy.",
    aspectRatio: "portrait",
  },
  {
    id: "hipmi-branding",
    title: "HIPMI Amikom Media Assets",
    category: "Social Media & Branding",
    description:
      "Cohesive visual content series and promotional layouts for student entrepreneurship organization.",
    aspectRatio: "square",
  },
];

export const education: Education = {
  institution: "Universitas Amikom Yogyakarta",
  degree: "Bachelor of Informatics",
  period: "2022 – 2026",
  gpa: "3.82 / 4.00",
  concentration: "Technology & Business Development",
  location: "Yogyakarta, Indonesia",
};

export const contact: ContactInfo = {
  email: "achmadhaidar.work@gmail.com",
  linkedin: "https://linkedin.com/in/achmadhaidartamimi",
  whatsapp: "https://wa.me/628121568323",
  github: "https://github.com/sedanghaidar",
  instagram: "https://instagram.com/achmdhaidar_",
};
