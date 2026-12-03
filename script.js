/* ============================================================
   Translations — EN / FR
   ============================================================ */
const translations = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      education: "Education",
      projects: "Projects",
      stack: "Stack",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm Madou Diakayeteba",
      title: "Full-Stack Developer · AI · Cloud/DevOps & IS Architecture",
      location: "Nouvelle-Aquitaine (Anglet 64), France",
      cta_contact: "Contact Me",
      cta_work: "View My Work",
      cta_cv: "View Resume",
    },
    about: {
      title: "About Me",
      p1: "Master 1 SIGLIS student (Information Systems & Software Engineering) at the University of Pau and the Adour Region (UPPA — Anglet) after a Master 1 in Artificial Intelligence and AWS Cloud training. I am actively looking for an internship (3 to 5 months, April – August 2027) and/or a work-study apprenticeship (Master 2) in Full-Stack Development, AI/Data, Cloud/DevOps, IT Project Management, or IS Architecture.",
      p2: "Holder of the French National Student-Entrepreneur Status (SNEE / Pépite ECA) and freelance Full-Stack developer (Java/Spring Boot, Python/FastAPI/Django, JS/TypeScript, React/Vue/NestJS, PHP/Laravel), I build all types of robust digital solutions — from SaaS platforms and RAG AI assistants to CI/CD pipelines and enterprise architectures.",
      download_cv: "Download Resume (PDF)",
    },
    experience: {
      title: "Experience",
      items: [
        {
          title: "Founder & Full-Stack Developer — MES NAISSANCES",
          company: "Student-Entrepreneur (SNEE / Pépite ECA, Anglet)",
          date: "2026 — Present",
          desc: "Design and end-to-end development of a GovTech SaaS civil registry platform (Java Spring Boot, React, MySQL, Docker). Implemented JWT authentication, RBAC access control, duplicate detection, and QR-code-certified PDF birth extracts alongside business modeling and field validation.",
          icon: "fas fa-rocket",
        },
        {
          title: "Freelance Full-Stack Developer",
          company: "Sole Proprietorship (Self-Employed)",
          date: "Sept. 2025 — Present",
          desc: "Design, development, and deployment of all types of custom digital solutions: SaaS platforms, business apps, e-commerce, and showcase websites (DEBLOQUE-BTP, GELGEC, KOUYATE-BTP, DIAK-SERVICE, IVO-COIFFURE, MISSIRA-IMPRIM). REST APIs, databases (MySQL, PostgreSQL), hosting (Vercel, Firebase, Render), and SEO optimization.",
          icon: "fas fa-laptop-code",
        },
        {
          title: "IT Maintenance & Systems Security Assistant",
          company: "EGITCOM",
          date: "Jul. 2024 — Jan. 2025",
          desc: "Assisted in developing business applications, maintained IT infrastructure and local networks, trained users on digital tools, drafted technical documentation, and implemented data security protocols.",
          icon: "fas fa-tools",
        },
        {
          title: "Mathematics Teacher",
          company: "Lycée Privé Fatoumata Siré, Bamako",
          date: "Nov. 2023 — Jun. 2024",
          desc: "Taught high school mathematics and provided full academic follow-up. Improved student results by 20% over the year through practical projects and regular parent-teacher tracking.",
          icon: "fas fa-chalkboard-teacher",
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          title:
            "Master 1 in Information Systems & Software Engineering (SIGLIS)",
          company:
            "Université de Pau et des Pays de l'Adour (UPPA) — Anglet Campus",
          date: "2026 — 2028",
          desc: "Enterprise Architecture (TOGAF / ArchiMate), Software Engineering (Java/Spring Boot, NestJS/Vue.js), DevOps (Docker Swarm, GitLab CI/CD, Prometheus/Grafana), Applied AI/RAG, and IT Project Management.",
          icon: "fas fa-graduation-cap",
        },
        {
          title: "Master 1 in Artificial Intelligence",
          company:
            "École Supérieure d'Informatique et d'Intelligence Artificielle (ESIIA) — Torcy",
          date: "2025 — 2026",
          desc: "Machine Learning, Deep Learning (Python, TensorFlow, scikit-learn), Computer Vision, Data Engineering, and AI-driven application design.",
          icon: "fas fa-brain",
        },
        {
          title: "AWS Cloud Computing Training",
          company: "Orange Digital Center",
          date: "2026",
          desc: "Cloud architecture fundamentals, AWS core services, deployment automation, security best practices, and cloud-native infrastructure.",
          icon: "fab fa-aws",
        },
        {
          title:
            "Bachelor's Degree in Computer Engineering (Licence Génie Informatique)",
          company: "Institut des Sciences Appliquées (ISA)",
          date: "2021 — 2024",
          desc: "Software development, algorithms, relational databases (SQL/MySQL), UML/Merise modeling, web technologies, and university LMS final-year project (OnlineCourse).",
          icon: "fas fa-university",
        },
      ],
    },
    projects: {
      title: "Projects",
      items: [
        /* 1. Live & visitable projects FIRST */
        {
          title: "Student Complaint Management",
          desc: "Live centralized platform allowing students to submit, track, and resolve complaints with full transparency and automated routing.",
          link: "Visit Live App",
          tags: ["React", "Django", "Python", "MySQL"],
          url: "https://grstiondesreclamations.web.app/",
          image:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
          icon: "fas fa-comments",
        },
        {
          title: "ALLSHOP Billing System",
          desc: "Live custom sales and invoicing web application for merchants featuring PDF invoice generation and role management.",
          link: "Visit Live App",
          tags: ["Vue.js", "Python", "Django", "MySQL"],
          url: "http://madou223.pythonanywhere.com/",
          image:
            "https://public-files.gumroad.com/variants/tct7wl5dfwb13m2fvyte6q9hsfow/3298c3eb001bbed90f1d616da66708480096a0a1b6e81bd4f8a2d6e9b831d301",
          icon: "fas fa-file-invoice-dollar",
        },
        {
          title: "BTP Abdoulaye KEITA — Website (DÉBLOQUÉ BTP)",
          desc: "Live showcase website for Abdoulaye KEITA's construction company: services, references, and contact.",
          link: "Visit Live Site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://debloque-btp.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80",
          icon: "fas fa-tools",
        },
        {
          title: "GELGEC BTP — Website",
          desc: "Live showcase website for Christian Njankeu's GELGEC BTP company: services, references, and contact information.",
          link: "Visit Live Site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://gelgecbtp.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
          icon: "fas fa-hard-hat",
        },
        {
          title: "BTP TAMBA KOUYATE — Website (KOUYATE-BTP)",
          desc: "Live showcase website for Tamba KOUYATE's construction company: technical design, site supervision, services, and project portfolio in Bamako.",
          link: "Visit Live Site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://kouyate-btp.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
          icon: "fas fa-hard-hat",
        },
        {
          title: "DS Service — Website (DIAK-SERVICE)",
          desc: "Live showcase website for DS Service, presenting IT services, past achievements, and contact details.",
          link: "Visit Live Site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://diak-service.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
          icon: "fas fa-laptop",
        },
        {
          title: "IVO Coiffure — Hair Salon Website",
          desc: "Live showcase website for IVO COIFFURE N°1 in Bamako: services, gallery, online booking, and contact for hair, beard, and beauty care.",
          link: "Visit Live Site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://ivo-coiffure.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
          icon: "fas fa-cut",
        },
        {
          title: "Missira-Imprim — Printing Website",
          desc: "Live showcase website for Missira Imprim in Bamako: printing services, custom textiles and promotional items, project gallery, and quote requests.",
          link: "Visit Live Site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://missira-imprim-site--madoudiakayeteb.replit.app/",
          image:
            "https://imprimeriedumaroc.com/wp-content/uploads/2022/12/maxresdefault.jpg",
          icon: "fas fa-print",
        },

        /* 2. Recent Master 1 SIGLIS / AI / DevOps / SaaS projects (detailed sheets) */
        {
          title: "MES NAISSANCES — GovTech SaaS Platform",
          desc: "Digital civil registry platform with multi-step birth declarations, JWT/RBAC security, duplicate detection, and QR-code-certified PDF extracts (SNEE / Pépite ECA).",
          link: "View Case Study",
          tags: ["Java", "Spring Boot", "React", "Docker", "MySQL"],
          url: "coming-soon.html?id=13",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
          icon: "fas fa-landmark",
        },
        {
          title: "EduCloud & MadouGPT — RAG AI Assistant",
          desc: "Local RAG-enabled AI assistant (Open WebUI, Groq/Gemini APIs) embedded into Moodle with a FastAPI analytics microservice, PostgreSQL, and Docker Swarm orchestration.",
          link: "View Case Study",
          tags: ["Python", "FastAPI", "RAG", "Docker", "PostgreSQL"],
          url: "coming-soon.html?id=14",
          image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
          icon: "fas fa-robot",
        },
        {
          title: "Sports-Reservation — Full-Stack & DevOps CI/CD",
          desc: "Campus sports booking platform built with Vue.js (Vite/Vitest) and NestJS (TypeScript/Jest), containerized with Docker, automated via GitLab CI/CD, and monitored with Prometheus & Grafana.",
          link: "View Case Study",
          tags: ["Vue.js", "NestJS", "TypeScript", "Docker", "CI/CD"],
          url: "coming-soon.html?id=15",
          image:
            "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&q=80",
          icon: "fas fa-cogs",
        },
        {
          title: "Enterprise IS Architecture — Adour Aéro Systèmes",
          desc: "Target Information Systems modeling (TOGAF / ArchiMate) and Gap Analysis integrating sovereign cloud hosting (ISO 27001 / SecNumCloud), cybersecurity, and industrial MES.",
          link: "View Case Study",
          tags: ["ArchiMate", "TOGAF", "Cloud", "DevOps"],
          url: "coming-soon.html?id=16",
          image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
          icon: "fas fa-sitemap",
        },
        {
          title: "AI Technical Search Assistant — EPTA Project",
          desc: "Master 1 SIGLIS tutored R&D project designing a contextual AI-powered technical search assistant and chatbot for EPTA industrial documentation.",
          link: "View Case Study",
          tags: ["Python", "AI", "RAG", "FastAPI"],
          url: "coming-soon.html?id=17",
          image:
            "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80",
          icon: "fas fa-brain",
        },
        {
          title: "LoyaLink — Property & Claims Management",
          desc: "Collaborative Laravel web application for managing rental properties, tenants, contracts, and maintenance claims with role-based workflows.",
          link: "View Case Study",
          tags: ["PHP", "Laravel", "MySQL", "API REST"],
          url: "coming-soon.html?id=18",
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
          icon: "fas fa-key",
        },

        /* 3. Other projects in development */
        {
          title: "School Management Platform",
          desc: "Complete digital management platform for Lycée Fatoumata Siré Touré de Samaya and partner schools: attendance, grades, timetables, and parent-teacher communication.",
          link: "View Details",
          tags: ["PHP", "Laravel", "Vue.js", "MySQL"],
          url: "coming-soon.html?id=1",
          image:
            "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
          icon: "fas fa-school",
        },
        {
          title: "ALLSHOP — E-commerce SaaS",
          desc: "Multi-vendor SaaS e-commerce platform enabling families and small businesses to create and manage their own online stores.",
          link: "View Details",
          tags: ["Vue.js", "Node.js", "MySQL", "SaaS"],
          url: "coming-soon.html?id=2",
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
          icon: "fas fa-shopping-cart",
        },
        {
          title: "ImmoBko — Real Estate Mali",
          desc: "Real estate management platform tailored for Mali: property listings, rental management, and an owner/tenant portal.",
          link: "View Details",
          tags: ["React", "Django", "Python", "MySQL"],
          url: "coming-soon.html?id=3",
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
          icon: "fas fa-building",
        },
        {
          title: "Sakina Voyage — Travel Agency",
          desc: "Online travel agency website for Sakina Voyage: destination catalog, custom quotes, and booking management.",
          link: "View Details",
          tags: ["React", "CSS3", "JavaScript"],
          url: "coming-soon.html?id=5",
          image:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
          icon: "fas fa-plane",
        },
        {
          title: "PharmaShop — Pharmacy App",
          desc: "Complete pharmacy management app: inventory tracking, sales, prescriptions, and a real-time reporting dashboard.",
          link: "View Details",
          tags: ["PHP", "Laravel", "Vue.js", "MySQL"],
          url: "coming-soon.html?id=6",
          image:
            "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80",
          icon: "fas fa-pills",
        },
        {
          title: "AI Theft Detection — Supermarkets",
          desc: "Real-time AI-powered theft detection system for supermarkets using computer vision and behavioral pattern analysis.",
          link: "View Details",
          tags: ["Python", "TensorFlow", "OpenCV", "AI"],
          url: "coming-soon.html?id=9",
          image:
            "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
          icon: "fas fa-eye",
        },
        {
          title: "Plant Disease Detection",
          desc: "AI system detecting plant diseases by analyzing leaf photos — providing farmers with early diagnosis and treatment recommendations.",
          link: "View Details",
          tags: ["Python", "TensorFlow", "Django", "AI"],
          url: "coming-soon.html?id=10",
          image:
            "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
          icon: "fas fa-leaf",
        },
        {
          title: "Digital Textbook — Teacher Sign-in",
          desc: "Digital attendance application replacing paper registers: teachers sign in electronically, tracking is automated and fully transparent.",
          link: "View Details",
          tags: ["Vue.js", "PHP", "MySQL"],
          url: "coming-soon.html?id=11",
          image:
            "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80",
          icon: "fas fa-book-open",
        },
      ],
    },
    stack: {
      title: "Technical Stack",
      categories: [
        {
          name: "Frontend",
          items: [
            { name: "React", icon: "fab fa-react", color: "#61dafb" },
            { name: "Next.js", icon: "fas fa-layer-group", color: "#111827" },
            { name: "Vue.js", icon: "fab fa-vuejs", color: "#42b883" },
            { name: "TypeScript", icon: "fas fa-code", color: "#3178c6" },
            { name: "JavaScript", icon: "fab fa-js", color: "#f7df1e" },
            { name: "Tailwind CSS", icon: "fas fa-wind", color: "#06b6d4" },
            { name: "HTML5 / CSS3", icon: "fab fa-html5", color: "#e34f26" },
          ],
        },
        {
          name: "Backend & APIs",
          items: [
            { name: "Java", icon: "fab fa-java", color: "#ea2d2e" },
            { name: "Spring Boot", icon: "fas fa-leaf", color: "#6db33f" },
            { name: "Python", icon: "fab fa-python", color: "#3776ab" },
            { name: "FastAPI", icon: "fas fa-bolt", color: "#009688" },
            { name: "Django", icon: "fas fa-server", color: "#0c4b33" },
            { name: "NestJS / Node", icon: "fab fa-node-js", color: "#339933" },
            { name: "PHP / Laravel", icon: "fab fa-laravel", color: "#ff2d20" },
          ],
        },
        {
          name: "AI & Data",
          items: [
            { name: "LLM / RAG", icon: "fas fa-robot", color: "#7c3aed" },
            { name: "TensorFlow", icon: "fas fa-brain", color: "#ff6f00" },
            {
              name: "scikit-learn",
              icon: "fas fa-chart-area",
              color: "#f89939",
            },
            { name: "PostgreSQL", icon: "fas fa-database", color: "#336791" },
            { name: "MySQL", icon: "fas fa-database", color: "#4479a1" },
          ],
        },
        {
          name: "Cloud, DevOps & IS Architecture",
          items: [
            { name: "Docker", icon: "fab fa-docker", color: "#2496ed" },
            { name: "GitLab CI/CD", icon: "fab fa-gitlab", color: "#fc6d26" },
            { name: "AWS", icon: "fab fa-aws", color: "#ff9900" },
            {
              name: "Prometheus & Grafana",
              icon: "fas fa-chart-line",
              color: "#e6522c",
            },
            {
              name: "ArchiMate / TOGAF",
              icon: "fas fa-sitemap",
              color: "#2563eb",
            },
            { name: "Git / GitHub", icon: "fab fa-github", color: "#181717" },
            { name: "Linux", icon: "fab fa-linux", color: "#fcc624" },
          ],
        },
      ],
    },
    contact: {
      title: "Get In Touch",
      subtitle:
        "Open to an internship (April – August 2027) and/or a Master 2 apprenticeship in Full-Stack Development, AI/Data, Cloud/DevOps, IT Project Management, or IS Architecture. Feel free to reach out!",
      location: "Nouvelle-Aquitaine, France",
      email: "Send an Email",
      whatsapp: "WhatsApp",
      cv: "Download CV",
    },
    footer: {
      copyright: "© 2026 Madou Diakayeteba. All rights reserved.",
    },
  },

  /* ---- FRENCH ---- */
  fr: {
    nav: {
      about: "À propos",
      experience: "Expérience",
      education: "Formations",
      projects: "Projets",
      stack: "Stack",
      contact: "Contact",
    },
    hero: {
      greeting: "Bonjour, je suis Madou Diakayeteba",
      title: "Développeur Full-Stack · IA · Cloud/DevOps & Architecture SI",
      location: "Nouvelle-Aquitaine (Anglet 64), France",
      cta_contact: "Me Contacter",
      cta_work: "Voir mes Projets",
      cta_cv: "Voir mon CV",
    },
    about: {
      title: "À Propos",
      p1: "Étudiant en Master 1 SIGLIS (Systèmes d'Information, Génie Logiciel et Ingénierie des Systèmes) à l'Université de Pau et des Pays de l'Adour (UPPA — Anglet) après un Master 1 en Intelligence Artificielle et une formation Cloud AWS. Je suis à la recherche d'un stage (3 à 5 mois, avril – août 2027) et/ou d'une alternance (Master 2) en Développement Full-Stack, IA/Data, Cloud/DevOps, Gestion de projet IT ou Architecture SI.",
      p2: "Titulaire du Statut National d'Étudiant Entrepreneur (SNEE / Pépite ECA) et développeur Full-Stack freelance (Java/Spring Boot, Python/FastAPI/Django, JS/TypeScript, React/Vue/NestJS, PHP/Laravel), je conçois tous types de solutions numériques robustes : plateformes SaaS, assistants IA RAG, pipelines CI/CD et architectures d'entreprise.",
      download_cv: "Télécharger mon CV (PDF)",
    },
    experience: {
      title: "Expérience",
      items: [
        {
          title: "Fondateur & Développeur Full-Stack — MES NAISSANCES",
          company: "Étudiant-Entrepreneur (SNEE / Pépite ECA, Anglet)",
          date: "2026 — Présent",
          desc: "Conception et développement de bout en bout d'une plateforme SaaS GovTech de gestion d'état civil (Java Spring Boot, React, MySQL, Docker). Authentification JWT, contrôle d'accès RBAC, détection de doublons, génération d'actes PDF certifiés par QR code et validation métier sur le terrain.",
          icon: "fas fa-rocket",
        },
        {
          title: "Développeur Full-Stack Freelance",
          company: "Entreprise Individuelle (Indépendant)",
          date: "Sept. 2025 — Présent",
          desc: "Conception, développement et mise en production de tous types de solutions numériques sur-mesure : plateformes SaaS, applications métiers, e-commerce et sites vitrines (DEBLOQUE-BTP, GELGEC, KOUYATE-BTP, DIAK-SERVICE, IVO-COIFFURE, MISSIRA-IMPRIM). APIs REST, bases de données (MySQL, PostgreSQL), déploiement (Vercel, Firebase, Render) et SEO.",
          icon: "fas fa-laptop-code",
        },
        {
          title: "Assistant Maintenance & Sécurité des Systèmes",
          company: "EGITCOM",
          date: "Juil. 2024 — Janv. 2025",
          desc: "Assistance au développement d'applications métiers, maintenance du parc informatique et des réseaux locaux, formation des utilisateurs aux outils numériques, rédaction de documentations techniques et mise en place de protocoles de sécurité.",
          icon: "fas fa-tools",
        },
        {
          title: "Enseignant de Mathématiques",
          company: "Lycée Privé Fatoumata Siré, Bamako",
          date: "Nov. 2023 — Juin 2024",
          desc: "Dispense de cours de mathématiques niveau Lycée et suivi pédagogique complet. Amélioration des résultats des élèves de 20 % sur l'année grâce à des projets pratiques et un suivi régulier avec les parents.",
          icon: "fas fa-chalkboard-teacher",
        },
      ],
    },
    education: {
      title: "Formations",
      items: [
        {
          title: "Master 1 Systèmes Informatiques (SIGLIS)",
          company:
            "Université de Pau et des Pays de l'Adour (UPPA) — Campus d'Anglet",
          date: "2026 — 2028",
          desc: "Architecture SI (TOGAF / ArchiMate), Génie Logiciel (Java/Spring Boot, NestJS/Vue.js), DevOps (Docker Swarm, GitLab CI/CD, Prometheus/Grafana), IA/RAG appliquée et gestion de projet IT.",
          icon: "fas fa-graduation-cap",
        },
        {
          title: "Master 1 Intelligence Artificielle",
          company:
            "École Supérieure d'Informatique et d'Intelligence Artificielle (ESIIA) — Torcy",
          date: "2025 — 2026",
          desc: "Machine Learning, Deep Learning (Python, TensorFlow, scikit-learn), vision par ordinateur, ingénierie de données et conception de solutions intelligentes.",
          icon: "fas fa-brain",
        },
        {
          title: "Formation Cloud Computing AWS",
          company: "Orange Digital Center",
          date: "2026",
          desc: "Fondamentaux d'architecture Cloud, services cœur AWS, automatisation de déploiements, bonnes pratiques de sécurité et infrastructures cloud-native.",
          icon: "fab fa-aws",
        },
        {
          title: "Licence en Génie Informatique",
          company: "Institut des Sciences Appliquées (ISA)",
          date: "2021 — 2024",
          desc: "Développement logiciel, algorithmique, bases de données relationnelles (SQL/MySQL), modélisation UML/Merise, technologies web et projet de fin d'études universitaire (OnlineCourse).",
          icon: "fas fa-university",
        },
      ],
    },
    projects: {
      title: "Projets",
      items: [
        /* 1. Projets déjà déployés et visitables EN PREMIER */
        {
          title: "Gestion des Réclamations Étudiants",
          desc: "Plateforme en ligne permettant aux étudiants de soumettre, suivre et résoudre leurs réclamations avec transparence et routage automatisé.",
          link: "Visiter l'application",
          tags: ["React", "Django", "Python", "MySQL"],
          url: "https://grstiondesreclamations.web.app/",
          image:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
          icon: "fas fa-comments",
        },
        {
          title: "ALLSHOP FACTURATION",
          desc: "Application web en ligne de gestion des ventes et facturation sur-mesure pour les commerçants (génération de PDF, gestion des rôles).",
          link: "Visiter l'application",
          tags: ["Vue.js", "Python", "Django", "MySQL"],
          url: "http://madou223.pythonanywhere.com/",
          image:
            "https://public-files.gumroad.com/variants/tct7wl5dfwb13m2fvyte6q9hsfow/3298c3eb001bbed90f1d616da66708480096a0a1b6e81bd4f8a2d6e9b831d301",
          icon: "fas fa-file-invoice-dollar",
        },
        {
          title: "Site web BTP Abdoulaye KEITA — DÉBLOQUÉ BTP",
          desc: "Site vitrine en ligne pour l'entreprise BTP d'Abdoulaye KEITA : services, références et informations de contact.",
          link: "Visiter le site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://debloque-btp.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80",
          icon: "fas fa-tools",
        },
        {
          title: "GELGEC BTP — Vitrine",
          desc: "Site vitrine en ligne pour l'entreprise BTP de Christian Njankeu : services, références et informations de contact.",
          link: "Visiter le site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://gelgecbtp.vercel.app/",
          image:
            "https://www.identiteentreprise.fr/_next/image?url=https:%2F%2Fwww.identiteentreprise.fr%2Fbackend%2Ffileadmin%2Freportage-entreprise%2Fbtp%2Fbtp-chantier-00053.jpg&w=3840&q=75",
          icon: "fas fa-hard-hat",
        },
        {
          title: "KOUYATE-BTP — Site Vitrine",
          desc: "Site vitrine en ligne pour KOUYATE-BTP : conception technique, supervision de chantiers, services, réalisations et contact à Bamako.",
          link: "Visiter le site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://kouyate-btp.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
          icon: "fas fa-hard-hat",
        },
        {
          title: "DS Service — Site Vitrine (DIAK-SERVICE)",
          desc: "Site vitrine en ligne pour DS Service : présentation des services informatiques, réalisations et coordonnées de contact.",
          link: "Visiter le site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://diak-service.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
          icon: "fas fa-laptop",
        },
        {
          title: "Salon de coiffure — Ivo Coiffure",
          desc: "Site vitrine moderne en ligne pour IVO COIFFURE N°1 à Bamako : services, galerie, réservation et contact pour coiffure, barbe et soins beauté.",
          link: "Visiter le site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://ivo-coiffure.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
          icon: "fas fa-cut",
        },
        {
          title: "Missira-Imprim — Imprimerie & Goodies",
          desc: "Site vitrine en ligne pour Missira Imprim à Bamako : présentation des services d'impression, textile personnalisé, goodies, galerie et demandes de devis.",
          link: "Visiter le site",
          tags: ["HTML5", "CSS3", "JavaScript"],
          url: "https://missira-imprim-site--madoudiakayeteb.replit.app/",
          image:
            "https://img.freepik.com/photos-premium/machines-imprimer-dans-imprimerie-moderne-technologies-ingenierie-industrie_1072114-6094.jpg",
          icon: "fas fa-print",
        },

        /* 2. Projets récents M1 SIGLIS / IA / DevOps / SaaS (fiches détaillées) */
        {
          title: "MES NAISSANCES — Plateforme SaaS GovTech",
          desc: "Plateforme numérique de gestion d'état civil avec déclarations multi-étapes, sécurité JWT/RBAC, détection de doublons et génération d'actes PDF certifiés par QR code (SNEE / Pépite ECA).",
          link: "Voir la fiche projet",
          tags: ["Java", "Spring Boot", "React", "Docker", "MySQL"],
          url: "coming-soon.html?id=13",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
          icon: "fas fa-landmark",
        },
        {
          title: "EduCloud & MadouGPT — Assistant IA RAG",
          desc: "Intégration d'un assistant IA RAG local (Open WebUI, APIs Groq/Gemini) dans Moodle avec microservice analytique FastAPI, PostgreSQL et orchestration Docker Swarm.",
          link: "Voir la fiche projet",
          tags: ["Python", "FastAPI", "RAG", "Docker", "PostgreSQL"],
          url: "coming-soon.html?id=14",
          image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
          icon: "fas fa-robot",
        },
        {
          title: "Sports-Reservation — Full-Stack & DevOps CI/CD",
          desc: "Application campus de réservation sportive en Vue.js (Vite/Vitest) et NestJS (TypeScript/Jest), conteneurisée sous Docker, automatisée via GitLab CI/CD et supervisée par Prometheus & Grafana.",
          link: "Voir la fiche projet",
          tags: ["Vue.js", "NestJS", "TypeScript", "Docker", "CI/CD"],
          url: "coming-soon.html?id=15",
          image:
            "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&q=80",
          icon: "fas fa-cogs",
        },
        {
          title: "Architecture SI — Adour Aéro Systèmes",
          desc: "Modélisation d'architecture d'entreprise cible (TOGAF / ArchiMate) et analyse d'écarts (Gap Analysis) intégrant Cloud souverain (ISO 27001 / SecNumCloud), cybersécurité et MES industriel.",
          link: "Voir l'étude de cas",
          tags: ["ArchiMate", "TOGAF", "Cloud", "DevOps"],
          url: "coming-soon.html?id=16",
          image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
          icon: "fas fa-sitemap",
        },
        {
          title: "Assistant de Recherche Technique IA — EPTA",
          desc: "Projet tutoré M1 SIGLIS (UPPA) visant à concevoir un assistant de recherche technique contextuel et chatbot IA pour la documentation industrielle d'EPTA.",
          link: "Voir la fiche projet",
          tags: ["Python", "IA", "RAG", "FastAPI"],
          url: "coming-soon.html?id=17",
          image:
            "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80",
          icon: "fas fa-brain",
        },
        {
          title: "LoyaLink — Gestion Immobilière & Réclamations",
          desc: "Application collaborative Laravel de gestion locative, suivi des contrats et traitement des réclamations entre propriétaires et locataires.",
          link: "Voir la fiche projet",
          tags: ["PHP", "Laravel", "MySQL", "API REST"],
          url: "coming-soon.html?id=18",
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
          icon: "fas fa-key",
        },

        /* 3. Autres projets applicatifs & IA */
        {
          title: "Plateforme de Gestion Scolaire",
          desc: "Plateforme de gestion complète pour le Lycée Fatoumata Siré Touré de Samaya et tout établissement partenaire : présences, notes, emplois du temps et communication parents-enseignants.",
          link: "Voir les détails",
          tags: ["PHP", "Laravel", "Vue.js", "MySQL"],
          url: "coming-soon.html?id=1",
          image:
            "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
          icon: "fas fa-school",
        },
        {
          title: "ALLSHOP — E-commerce SaaS",
          desc: "Plateforme SaaS multi-vendeurs permettant aux familles et petites entreprises de créer et gérer leur boutique en ligne.",
          link: "Voir les détails",
          tags: ["Vue.js", "Node.js", "MySQL", "SaaS"],
          url: "coming-soon.html?id=2",
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
          icon: "fas fa-shopping-cart",
        },
        {
          title: "ImmoBko — Immobilier Mali",
          desc: "Plateforme de gestion immobilière adaptée au Mali : annonces de biens, gestion locative et portail propriétaires/locataires.",
          link: "Voir les détails",
          tags: ["React", "Django", "Python", "MySQL"],
          url: "coming-soon.html?id=3",
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
          icon: "fas fa-building",
        },
        {
          title: "Sakina Voyage — Agence de Voyage",
          desc: "Site web pour l'agence Sakina Voyage : catalogue de destinations, devis personnalisés et gestion des réservations en ligne.",
          link: "Voir les détails",
          tags: ["React", "CSS3", "JavaScript"],
          url: "coming-soon.html?id=5",
          image:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
          icon: "fas fa-plane",
        },
        {
          title: "PharmaShop — Gestion Pharmacie",
          desc: "Application complète de gestion de pharmacie : stocks, ventes, ordonnances et tableau de bord de reporting en temps réel.",
          link: "Voir les détails",
          tags: ["PHP", "Laravel", "Vue.js", "MySQL"],
          url: "coming-soon.html?id=6",
          image:
            "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80",
          icon: "fas fa-pills",
        },
        {
          title: "Système de détection de Vols par IA",
          desc: "Système de détection de vols en temps réel dans les supermarchés, basé sur la vision par ordinateur et l'analyse comportementale.",
          link: "Voir les détails",
          tags: ["Python", "TensorFlow", "OpenCV", "IA"],
          url: "coming-soon.html?id=9",
          image:
            "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
          icon: "fas fa-eye",
        },
        {
          title: "Plateforme de détection de Maladies des Plantes",
          desc: "Système IA de diagnostic des maladies des plantes par analyse photo de feuilles — aide les agriculteurs avec des recommandations de traitement.",
          link: "Voir les détails",
          tags: ["Python", "TensorFlow", "Django", "IA"],
          url: "coming-soon.html?id=10",
          image:
            "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
          icon: "fas fa-leaf",
        },
        {
          title: "Cahier de Texte Numérique",
          desc: "Application d'émargement numérique remplaçant les registres papier : les enseignants signent électroniquement, le suivi est automatisé et transparent.",
          link: "Voir les détails",
          tags: ["Vue.js", "PHP", "Laravel", "MySQL"],
          url: "coming-soon.html?id=11",
          image:
            "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80",
          icon: "fas fa-book-open",
        },
      ],
    },
    stack: {
      title: "Stack Technique",
      categories: [
        {
          name: "Frontend",
          items: [
            { name: "React", icon: "fab fa-react", color: "#61dafb" },
            { name: "Next.js", icon: "fas fa-layer-group", color: "#111827" },
            { name: "Vue.js", icon: "fab fa-vuejs", color: "#42b883" },
            { name: "TypeScript", icon: "fas fa-code", color: "#3178c6" },
            { name: "JavaScript", icon: "fab fa-js", color: "#f7df1e" },
            { name: "Tailwind CSS", icon: "fas fa-wind", color: "#06b6d4" },
            { name: "HTML5 / CSS3", icon: "fab fa-html5", color: "#e34f26" },
          ],
        },
        {
          name: "Backend & APIs",
          items: [
            { name: "Java", icon: "fab fa-java", color: "#ea2d2e" },
            { name: "Spring Boot", icon: "fas fa-leaf", color: "#6db33f" },
            { name: "Python", icon: "fab fa-python", color: "#3776ab" },
            { name: "FastAPI", icon: "fas fa-bolt", color: "#009688" },
            { name: "Django", icon: "fas fa-server", color: "#0c4b33" },
            { name: "NestJS / Node", icon: "fab fa-node-js", color: "#339933" },
            { name: "PHP / Laravel", icon: "fab fa-laravel", color: "#ff2d20" },
          ],
        },
        {
          name: "IA & Data",
          items: [
            { name: "LLM / RAG", icon: "fas fa-robot", color: "#7c3aed" },
            { name: "TensorFlow", icon: "fas fa-brain", color: "#ff6f00" },
            {
              name: "scikit-learn",
              icon: "fas fa-chart-area",
              color: "#f89939",
            },
            { name: "PostgreSQL", icon: "fas fa-database", color: "#336791" },
            { name: "MySQL", icon: "fas fa-database", color: "#4479a1" },
          ],
        },
        {
          name: "Cloud, DevOps & Architecture SI",
          items: [
            { name: "Docker", icon: "fab fa-docker", color: "#2496ed" },
            { name: "GitLab CI/CD", icon: "fab fa-gitlab", color: "#fc6d26" },
            { name: "AWS", icon: "fab fa-aws", color: "#ff9900" },
            {
              name: "Prometheus & Grafana",
              icon: "fas fa-chart-line",
              color: "#e6522c",
            },
            {
              name: "ArchiMate / TOGAF",
              icon: "fas fa-sitemap",
              color: "#2563eb",
            },
            { name: "Git / GitHub", icon: "fab fa-github", color: "#181717" },
            { name: "Linux", icon: "fab fa-linux", color: "#fcc624" },
          ],
        },
      ],
    },
    contact: {
      title: "Me Contacter",
      subtitle:
        "Disponible pour un stage (avril – août 2027) et/ou une alternance (Master 2) en Développement Full-Stack, IA/Data, Cloud/DevOps, Gestion de projet IT ou Architecture SI. N'hésitez pas à me contacter !",
      location: "Nouvelle-Aquitaine, France",
      email: "Envoyer un Email",
      whatsapp: "WhatsApp",
      cv: "Télécharger mon CV",
    },
    footer: {
      copyright: "© 2026 Madou Diakayeteba. Tous droits réservés.",
    },
  },
};

/* ============================================================
   Tag icon lookup
   ============================================================ */
const tagIconMap = {
  html5: "fab fa-html5",
  css3: "fab fa-css3-alt",
  javascript: "fab fa-js",
  typescript: "fas fa-code",
  "vue.js": "fab fa-vuejs",
  react: "fab fa-react",
  java: "fab fa-java",
  "spring boot": "fas fa-leaf",
  python: "fab fa-python",
  fastapi: "fas fa-bolt",
  nestjs: "fas fa-server",
  "api rest": "fas fa-plug",
  responsive: "fas fa-mobile-alt",
  "node.js": "fab fa-node-js",
  mysql: "fas fa-database",
  postgresql: "fas fa-database",
  php: "fab fa-php",
  laravel: "fab fa-laravel",
  django: "fas fa-server",
  saas: "fas fa-cloud",
  cloud: "fas fa-cloud",
  docker: "fab fa-docker",
  "ci/cd": "fab fa-gitlab",
  devops: "fas fa-cogs",
  archimate: "fas fa-sitemap",
  togaf: "fas fa-project-diagram",
  tensorflow: "fas fa-brain",
  opencv: "fas fa-eye",
  rag: "fas fa-robot",
  ai: "fas fa-robot",
  ia: "fas fa-robot",
};

const tagColorMap = {
  html5: "#e34f26",
  css3: "#1572b6",
  javascript: "#f0b429",
  typescript: "#3178c6",
  "vue.js": "#42b883",
  react: "#00d8ff",
  java: "#ea2d2e",
  "spring boot": "#6db33f",
  python: "#3776ab",
  fastapi: "#009688",
  nestjs: "#e0234e",
  "api rest": "#2563eb",
  responsive: "#10b981",
  "node.js": "#339933",
  mysql: "#4479a1",
  postgresql: "#336791",
  php: "#8892c8",
  laravel: "#ff2d20",
  django: "#0da574",
  saas: "#6366f1",
  cloud: "#0284c7",
  docker: "#2496ed",
  "ci/cd": "#fc6d26",
  devops: "#0d9488",
  archimate: "#2563eb",
  togaf: "#1e40af",
  tensorflow: "#ff6f00",
  opencv: "#5c3ee8",
  rag: "#7c3aed",
  ai: "#7c3aed",
  ia: "#7c3aed",
};

function getTagIcon(tag) {
  return tagIconMap[tag.toLowerCase()] || "fas fa-code";
}
function getTagColor(tag) {
  return tagColorMap[tag.toLowerCase()] || "var(--primary)";
}

/* ============================================================
   State
   ============================================================ */
let currentLang = "fr";
let typingAnimationId = 0;

/* ============================================================
   Language helpers
   ============================================================ */
function detectLanguage() {
  const stored = localStorage.getItem("portfolioLang");
  if (stored === "en" || stored === "fr") return stored;
  return (navigator.language || "").startsWith("fr") ? "fr" : "en";
}

function t(key) {
  const parts = key.split(".");
  let value = translations[currentLang];
  for (const k of parts) {
    if (value == null) return key;
    value = value[k];
  }
  return typeof value === "string" ? value : key;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") {
      el.classList.add("lang-transition");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.textContent = val;
          el.classList.remove("lang-transition");
        });
      });
    }
  });
}

function updateLangButtons() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
}

function setLanguage(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  localStorage.setItem("portfolioLang", lang);
  document.documentElement.lang = lang;
  updateLangButtons();
  applyTranslations();
  renderTimeline();
  renderEducation();
  renderProjects();
  renderStack();
  startTypingAnimation();
}

/* ============================================================
   Typing animation
   ============================================================ */
function startTypingAnimation() {
  const el = document.getElementById("heroGreeting");
  if (!el) return;

  const animId = ++typingAnimationId;
  const text = translations[currentLang]?.hero?.greeting ?? "";
  if (!text) return;
  let i = 0;

  el.innerHTML = '<span class="cursor"></span>';

  function typeNext() {
    if (animId !== typingAnimationId) return;
    if (i <= text.length) {
      el.innerHTML = text.substring(0, i) + '<span class="cursor"></span>';
      i++;
      setTimeout(typeNext, i === 1 ? 350 : 55);
    }
  }

  setTimeout(typeNext, 200);
}

/* ============================================================
   Floating icons (hero background)
   ============================================================ */
function initFloatingIcons() {
  const container = document.getElementById("floatingIcons");
  if (!container) return;

  const icons = [
    { cls: "fab fa-java", color: "#ea2d2e" },
    { cls: "fab fa-docker", color: "#2496ed" },
    { cls: "fab fa-python", color: "#3776ab" },
    { cls: "fab fa-react", color: "#61dafb" },
    { cls: "fab fa-vuejs", color: "#42b883" },
    { cls: "fab fa-gitlab", color: "#fc6d26" },
    { cls: "fab fa-aws", color: "#ff9900" },
    { cls: "fas fa-database", color: "#336791" },
    { cls: "fab fa-js", color: "#f7df1e" },
    { cls: "fab fa-php", color: "#777bb4" },
    { cls: "fab fa-linux", color: "#fcc624" },
    { cls: "fas fa-robot", color: "#7c3aed" },
  ];

  function spawnIcon() {
    const src = icons[Math.floor(Math.random() * icons.length)];
    const size = Math.random() * 28 + 18;
    const left = Math.random() * 96;
    const duration = Math.random() * 10 + 9;
    const delay = Math.random() * 3;

    const el = document.createElement("i");
    el.className = src.cls + " floating-icon";
    el.style.cssText = `
      left: ${left}%;
      bottom: -60px;
      font-size: ${size}px;
      color: ${src.color};
      animation-name: floatUp;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      animation-timing-function: linear;
      animation-fill-mode: both;
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay + 1) * 1000);
  }

  for (let i = 0; i < 10; i++) setTimeout(spawnIcon, i * 500);
  setInterval(spawnIcon, 1400);
}

/* ============================================================
   Intersection Observer — fade-up
   ============================================================ */
function observeFadeElements() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".fade-up:not(.visible)").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) {
      el.classList.add("visible");
    } else {
      obs.observe(el);
    }
  });
}

/* ============================================================
   Dynamic rendering — Timeline helper (Experience & Education)
   ============================================================ */
function renderTimelineSection(containerId, items, companyIcon) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  if (!items.length) return;

  items.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "timeline-item fade-up";
    div.style.transitionDelay = `${idx * 0.08}s`;

    div.innerHTML = `
      <div class="timeline-icon">
        <i class="${item.icon}"></i>
      </div>
      <div class="timeline-card">
        <h3>${item.title}</h3>
        <p class="tc-company"><i class="${companyIcon}"></i> ${item.company}</p>
        <p class="tc-date"><i class="fas fa-calendar-alt"></i> ${item.date}</p>
        <p class="tc-desc">${item.desc}</p>
      </div>
    `;

    container.appendChild(div);
  });

  observeFadeElements();
}

function renderTimeline() {
  const items = translations[currentLang]?.experience?.items ?? [];
  renderTimelineSection("timeline", items, "fas fa-building");
}

function renderEducation() {
  const items = translations[currentLang]?.education?.items ?? [];
  renderTimelineSection("educationTimeline", items, "fas fa-school");
}

/* ============================================================
   Dynamic rendering — Projects
   ============================================================ */
function renderProjects() {
  const container = document.getElementById('projectsGrid');
  if (!container) return;
  container.innerHTML = '';

  const items = translations[currentLang]?.projects?.items ?? [];
  if (!items.length) return;

  items.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'project-card fade-up';
    card.style.transitionDelay = `${idx * 0.1}s`;

    const isExternal = item.url.startsWith('http');
    const linkAttrs  = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';

    const tags = Array.isArray(item.tags) ? item.tags : [];
    const tagsHTML = tags.map(tag =>
      `<span class="project-tag"><i class="${getTagIcon(tag)}" style="color:${getTagColor(tag)}"></i> ${tag}</span>`
    ).join('');

    card.innerHTML = `
      <a href="${item.url}" ${linkAttrs} class="project-image" aria-label="${item.title}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="project-overlay">
          <i class="fas fa-external-link-alt"></i>
        </div>
      </a>
      <div class="project-content">
        <h3><i class="${item.icon}"></i> ${item.title}</h3>
        <p>${item.desc}</p>
        <div class="project-tags">${tagsHTML}</div>
        <a href="${item.url}" ${linkAttrs} class="project-link">
          ${item.link} <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    `;

    container.appendChild(card);
  });

  observeFadeElements();
}

/* ============================================================
   Dynamic rendering — Stack
   ============================================================ */
function renderStack() {
  const container = document.getElementById("stackContent");
  if (!container) return;
  container.innerHTML = "";

  const categories = translations[currentLang]?.stack?.categories ?? [];
  if (!categories.length) return;

  const wrap = document.createElement("div");
  wrap.className = "stack-categories";

  categories.forEach((cat, idx) => {
    const catDiv = document.createElement("div");
    catDiv.className = "stack-category fade-up";
    catDiv.style.transitionDelay = `${idx * 0.1}s`;

    const itemsHTML = cat.items
      .map(
        (item) => `
      <div class="stack-item">
        <i class="${item.icon}" style="color:${item.color}"></i>
        <span>${item.name}</span>
      </div>
    `,
      )
      .join("");

    catDiv.innerHTML = `
      <h3>${cat.name}</h3>
      <div class="stack-grid">${itemsHTML}</div>
    `;

    wrap.appendChild(catDiv);
  });

  container.appendChild(wrap);
  observeFadeElements();
}

/* ============================================================
   Navbar scroll effect
   ============================================================ */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener(
    "scroll",
    () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    },
    { passive: true },
  );
}

/* ============================================================
   Language switcher event listeners
   ============================================================ */
function initLangSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

/* ============================================================
   Mobile hamburger menu
   ============================================================ */
function initMobileMenu() {
  const menuBtn  = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const navbar   = document.getElementById('navbar');
  if (!menuBtn || !navLinks) return;

  const icon = menuBtn.querySelector('i');

  function closeMenu() {
    navLinks.classList.remove('mobile-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (icon) {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('mobile-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    if (icon) {
      icon.classList.toggle('fa-bars', !isOpen);
      icon.classList.toggle('fa-times', isOpen);
    }
  });

  // Ferme le menu dès qu'on clique sur une section (ex: Contact)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Ferme le menu si on clique en dehors ou avec Échap
  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target)) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ============================================================
   DOMContentLoaded
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initLangSwitcher();
  initMobileMenu();
  initFloatingIcons();

  currentLang = detectLanguage();
  document.documentElement.lang = currentLang;

  renderTimeline();
  renderEducation();
  renderProjects();
  renderStack();

  applyTranslations();
  updateLangButtons();
  startTypingAnimation();

  setTimeout(() => {
    document
      .querySelectorAll(".hero .fade-up")
      .forEach((el) => el.classList.add("visible"));
    observeFadeElements();
  }, 120);
});
