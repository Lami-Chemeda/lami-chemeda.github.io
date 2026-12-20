'use client';
import { useEffect, useState, useRef } from 'react';
import Script from 'next/script';
import './globals.css';
import DevTerminal from './components/DevTerminal';
import ProjectModal from './components/ProjectModal';

function AnalyticsMap() {
  const mapRef = useRef(null);
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.innerHTML = '';
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = '//rf.revolvermaps.com/0/0/8.js?i=5m9q8z7x1v2&m=0&c=3b82f6&cr1=ffffff&f=arial&l=33';
    script.async = true;
    mapRef.current.appendChild(script);
  }, []);
  return <div ref={mapRef} style={{ display: 'flex', justifyContent: 'center', overflow: 'hidden', borderRadius: '1rem', padding: '1rem', background: 'rgba(15, 23, 42, 0.4)', border: '1px solid rgba(59, 130, 246, 0.2)' }} />;
}

const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Lami Chemeda Kitila',
  jobTitle: 'Software Developer & AI Engineer',
  description:
    'Software developer and AI engineer at OTech, working on Odoo ERP across inventory, sales, procurement, HR, fleet, MRP, and other business modules.',
  url: 'https://lami-chemeda-github-io-75n7.vercel.app',
  sameAs: [
    'https://github.com/Lami-Chemeda',
    'https://github.com/Lami-Chemeda/Lami-Chemeda#readme',
    'https://www.linkedin.com/in/lami-chemeda',
    'https://ethiopian-government-online-voting.onrender.com/'
  ],
  knowsAbout: [
    'Odoo ERP',
    'Artificial Intelligence',
    'Inventory Management',
    'Sales Management',
    'Procurement',
    'Human Resources',
    'Fleet Management',
    'Manufacturing Resource Planning',
    'React Native',
    'ASP.NET',
    'Node.js',
    'Python',
    'MySQL',
    'MongoDB',
    'ERP Systems',
    'Full-Stack Development'
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Addis Ababa',
    addressCountry: 'Ethiopia'
  }
};

const SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Ethiopian Government Online Voting System',
  applicationCategory: 'GovernmentSecurityApplication',
  operatingSystem: 'Web Browser',
  url: 'https://ethiopian-government-online-voting.onrender.com/',
  author: {
    '@type': 'Person',
    name: 'Lami Chemeda Kitila',
    url: 'https://github.com/Lami-Chemeda'
  },
  description:
    'A secure, high-concurrency nationwide supervisory and electronic voting system engineered for the Ethiopian Government by Lami Chemeda Kitila.'
};

const ALL_PROJECTS = [
  {
    id: 'egovs-supervisor',
    title: 'Ethiopian Government Online Voting System (Supervisor Panel)',
    category: 'Enterprise & Gov',
    img: '/images/Screenshot 2026-03-16 101652.png',
    problem: 'The Ethiopian Government needed a secure, high-concurrency supervisory platform to monitor nationwide electronic voting stations in real time without data loss or tampering.',
    solution: 'Built a multi-tiered ASP.NET and MySQL backend architecture with real-time websocket updates, cryptographic data verification, and strict role-based supervisor controls.',
    tech: ['ASP.NET', 'C#', 'MySQL', 'WebSockets', 'RBAC Security', 'Bootstrap'],
    demoUrl: 'https://ethiopian-government-online-voting.onrender.com/',
    githubUrl: 'https://github.com/Lami-Chemeda'
  },
  {
    id: 'egovs-admin',
    title: 'Ethiopian Government Online Voting System (Admin Dashboard)',
    category: 'Enterprise & Gov',
    img: '/images/Screenshot 2026-03-16 100833.png',
    problem: 'Election administrators required a centralized analytics dashboard to generate audit logs, manage voter registries, and visualize regional voting distributions.',
    solution: 'Engineered a reactive dashboard featuring real-time graphical data aggregations, automated PDF audit reports, and encrypted administrative workflows.',
    tech: ['ASP.NET Core', 'ADO.NET', 'Chart.js', 'SQL Server', 'Enterprise Security'],
    demoUrl: 'https://ethiopian-government-online-voting.onrender.com/',
    githubUrl: 'https://github.com/Lami-Chemeda'
  },
  {
    id: 'currency-app',
    title: 'Currency Converter (RN + Node)',
    category: 'Mobile Apps',
    img: '/images/Screenshot 2025-02-13 004359.png',
    problem: 'Users and financial traders needed a fast, reliable cross-platform mobile app capable of fetching live global exchange rates with offline fallback capabilities.',
    solution: 'Developed a smooth React Native mobile frontend backed by a Node.js Express API that polls live financial rates and caches them locally using SQLite/AsyncStorage.',
    tech: ['React Native', 'Node.js', 'Express.js', 'REST API', 'AsyncStorage', 'Android/iOS']
  },
  {
    id: 'rn-calc',
    title: 'RN Scientific Calculator + API',
    category: 'Mobile Apps',
    img: '/images/Screenshot 2025-02-12 112228.png',
    problem: 'Engineers and students required an advanced scientific calculator on mobile with zero latency and cloud-synchronized computation history.',
    solution: 'Designed an ergonomic mobile interface in React Native with custom mathematical parsing algorithms and a cloud REST API backend to save user calculation sheets.',
    tech: ['React Native', 'JavaScript ES6+', 'Math.js', 'Node API', 'Cross-Platform']
  },
  {
    id: 'aspnet-login',
    title: 'Secure ASP.NET Authentication Portal',
    category: 'Enterprise & Gov',
    img: '/images/Screenshot 2025-02-12 113607.png',
    problem: 'Enterprise portals frequently suffer from session hijacking and SQL injection vulnerabilities during employee login and onboarding.',
    solution: 'Implemented an enterprise-grade authentication gateway using ASP.NET Identity, salted password hashing, anti-forgery tokens, and multi-factor authentication triggers.',
    tech: ['ASP.NET Core', 'C#', 'SQL Server', 'Entity Framework', 'Cybersecurity']
  },
  {
    id: 'java-employee',
    title: 'Java Enterprise Employee System',
    category: 'Enterprise & Gov',
    img: '/images/Screenshot 2024-12-25 045730.png',
    problem: 'HR departments required a reliable desktop/client-server system to manage thousands of employee payroll records, attendance logs, and performance appraisals.',
    solution: 'Developed an object-oriented Java application utilizing MVC architecture, JDBC database pooling with MySQL, and automated Excel/PDF report generation.',
    tech: ['Java SE/EE', 'JDBC', 'MySQL', 'MVC Architecture', 'Swing/FX', 'OOP']
  },
  {
    id: 'html-calc',
    title: 'Responsive Web Calculator',
    category: 'Web Platforms',
    img: '/images/Screenshot 2025-02-12 110603.png',
    problem: 'A lightweight, zero-dependency browser calculator needed for quick financial estimations across desktop and mobile browsers without loading external libraries.',
    solution: 'Built a lightning-fast vanilla JavaScript application leveraging CSS Grid, modern glassmorphism styling, and keyboard event listeners.',
    tech: ['HTML5', 'CSS3 Glassmorphism', 'Vanilla JavaScript', 'DOM Manipulation']
  }
];

const PROJECT_DIRECTORY = [
  { title: 'Ethiopian Government Online Voting System', type: 'Enterprise & Government', description: 'A web platform for election administration, supervisory workflows, and voting operations.', tags: ['ASP.NET', 'C#', 'MySQL'], projectId: 'egovs-supervisor' },
  { title: 'Student Registration System', type: 'Web Application', description: 'A web application concept for student registration and administration.', tags: ['Web application'], projectId: null },
  { title: 'Employee Résumé Analyzer', type: 'AI & Data', description: 'A résumé analysis project exploring automated document review.', tags: ['Python', 'AI'], projectId: null },
  { title: 'Fleet Management System', type: 'ERP & Business Systems', description: 'An Odoo-based project for fleet and vehicle management.', tags: ['Odoo', 'Python'], projectId: null },
  { title: 'Currency Converter App', type: 'Mobile Application', description: 'A mobile currency conversion application built with React Native.', tags: ['React Native', 'Node.js'], projectId: 'currency-app' },
  { title: 'Product Tracker', type: 'Backend & Data', description: 'A Python project for tracking products and related information.', tags: ['Python'], projectId: null }
];

const CHAT_SUGGESTIONS = ['What does Lami work on?', 'Tell me about the voting system', 'What technologies does he use?', 'How can I contact Lami?'];

function normalizeChatText(value) {
  return value.toLowerCase().replace(/[^a-z0-9@.+\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function answerProjectQuestion(query) {
  const matches = ALL_PROJECTS.map((project) => {
    const title = normalizeChatText(project.title);
    const titleTerms = title.split(' ').filter((term) => term.length > 3);
    const aliasMatch =
      (query.includes('voting') && project.id.startsWith('egovs')) ||
      (query.includes('currency') && project.id === 'currency-app') ||
      (query.includes('calculator') && project.id === 'rn-calc') ||
      (query.includes('authentication') && project.id === 'aspnet-login') ||
      (query.includes('employee system') && project.id === 'java-employee');
    const termMatches = titleTerms.filter((term) => query.includes(term));
    return { project, score: title && query.includes(title) ? 100 + title.length : aliasMatch ? 80 : termMatches.length * 10 };
  }).filter((match) => match.score > 0).sort((a, b) => b.score - a.score).map((match) => match.project);
  if (!matches.length) return null;

  const asksProblem = /\b(problem|challenge|why|need|needed)\b/.test(query);
  const asksSolution = /\b(solution|how did|how was|built|approach|implemented)\b/.test(query);
  const asksTech = /\b(technology|technologies|tech|stack|language|tool|framework|database)\b/.test(query);
  const asksLink = /\b(link|demo|live|source|code|github|repository)\b/.test(query);
  const project = matches[0];

  if (/\b(list|all|which|what)\b/.test(query) && matches.length > 1) {
    return `Matching projects: ${matches.map((item) => item.title).join('; ')}.`;
  }
  if (asksProblem) return `${project.title}: ${project.problem}`;
  if (asksSolution) return `${project.title}: ${project.solution}`;
  if (asksTech) return `${project.title} uses ${project.tech.join(', ')}.`;
  if (asksLink) {
    const links = [project.demoUrl && `Live demo: ${project.demoUrl}`, project.githubUrl && `Code/profile: ${project.githubUrl}`].filter(Boolean);
    return links.length ? links.join(' ') : `The portfolio does not list a public demo or repository link for ${project.title}.`;
  }
  return `${project.title} (${project.category}). ${project.problem} ${project.solution} Technologies: ${project.tech.join(', ')}.`;
}

function getPortfolioAnswer(question) {
  const query = normalizeChatText(question);
  const projectAnswer = answerProjectQuestion(query);
  if (projectAnswer) return projectAnswer;

  if (/\b(are you|who are you|who is lami|introduce yourself|your name|about lami)\b/.test(query) || /\bwho\s+(is|are)\s+lami\b/.test(query)) {
    return 'Lami Chemeda Kitila is a Software Developer and AI Engineer at OTech. His portfolio highlights Odoo ERP, AI engineering, full-stack software, web, and mobile projects.';
  }
  if (/\b(where|which|what)\b.*\b(graduate|graduated|study|studied|education|university|college|school)\b/.test(query) || /\b(graduate|graduated|studied|education|university|college)\b/.test(query)) {
    return 'The portfolio lists a BSc in Information Technology from MAU University. It does not spell out the university’s full name.';
  }
  if (/\b(cgpa|gpa|grade|academic score|exit exam|exam score)\b/.test(query)) {
    return 'The About section lists a CGPA of 3.86 and an exit exam score of 68/100.';
  }
  if (/\b(age|how old|sex|gender|location|live|from)\b/.test(query)) {
    return 'The profile lists Addis Ababa, Ethiopia as Lami’s location and lists his age as 24.';
  }
  if (/\b(what|which|where|when|who|how)\b/.test(query) && /\b(doing|work|working|job|company|employer|now|currently)\b/.test(query) || /\b(otech|odoo|erp|inventory|sales|procurement|fleet|mrp|human resources|\bhr\b)\b/.test(query)) {
    return 'Lami is a Software Developer and AI Engineer at OTech. He works with Odoo modules including inventory, sales, procurement, HR, fleet, MRP, and other Odoo modules.';
  }
  if (/\b(contact|email|phone|reach|hire|telegram|linkedin|github)\b/.test(query)) {
    return 'Contact Lami at lami28807@gmail.com, +251 920 939 012, or +251 983 664 549. Telegram: @akkakeefanjiraadhedhuga. GitHub: https://github.com/Lami-Chemeda. LinkedIn: https://www.linkedin.com/in/lami-chemeda.';
  }
  if (/\b(project|projects|portfolio|work|build|voting|mobile|currency|student|fleet|resume analyzer|product tracker)\b/.test(query)) {
    return `The portfolio lists these projects: ${[...ALL_PROJECTS.map((project) => project.title), ...PROJECT_DIRECTORY.filter((project) => !project.projectId).map((project) => project.title)].join('; ')}. Ask about a specific project for its details.`;
  }
  if (/\b(skill|technology|technologies|stack|language|tool|backend|frontend|database|ai)\b/.test(query)) {
    return 'Technologies listed include Python, JavaScript, C#, Java, C++, PHP, SQL, Odoo, ASP.NET Core, Node.js, Express.js, Django, REST APIs, React, React Native, HTML, CSS, Tailwind CSS, MySQL, PostgreSQL, MongoDB, and SQL Server. Areas include AI engineering, backend/API development, business systems, and data/database work.';
  }
  if (/\b(cert|certificate|certification|udacity)\b/.test(query)) {
    return 'The portfolio lists Udacity certificates in Android Development, Programming, and Data Analysis.';
  }
  if (/\b(experience|career|resume|résumé|employment|otech company)\b/.test(query)) {
    return 'The résumé lists Software Developer & AI Engineer at OTech Engineering and Solution Company, starting September 20, 2025, working on Odoo ERP modules and software/AI engineering. It also lists university project development at MAU University.';
  }
  if (/\b(analytics|visitor|visitors|tracking|globe)\b/.test(query)) {
    return 'The portfolio includes a global visitor map and says detailed backend analytics are monitored through Google Analytics.';
  }
  if (/\b(theme|color|design|responsive|mobile view|phone)\b/.test(query)) {
    return 'The portfolio supports desktop and mobile layouts and has three themes: Light, Midnight, and Dark. Use the theme control in the top navigation to cycle between them.';
  }
  return 'I couldn’t match that question to a detail in the portfolio. Try asking about a project, OTech/Odoo work, technologies, education, certificates, experience, or contact details.';
}

function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I’m Lami’s portfolio assistant. Ask me about his work, projects, technologies, or how to get in touch.' }
  ]);

  const askQuestion = (prompt) => {
    const text = (prompt || question).trim();
    if (!text) return;
    setMessages((current) => [...current, { role: 'user', text }, { role: 'assistant', text: getPortfolioAnswer(text) }]);
    setQuestion('');
  };

  return (
    <div className="chatbot-root">
      {isOpen && <section className="chatbot-panel" aria-label="Portfolio assistant" aria-live="polite">
        <div className="chatbot-header"><div><strong>Portfolio assistant</strong><span>Answers about Lami’s work</span></div><button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat">×</button></div>
        <div className="chatbot-messages">{messages.map((message, index) => <p className={`chat-message ${message.role}`} key={`${index}-${message.role}`}>{message.text}</p>)}</div>
        {messages.length === 1 && <div className="chatbot-suggestions">{CHAT_SUGGESTIONS.map((suggestion) => <button type="button" key={suggestion} onClick={() => askQuestion(suggestion)}>{suggestion}</button>)}</div>}
        <form className="chatbot-form" onSubmit={(event) => { event.preventDefault(); askQuestion(); }}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about projects or experience…" aria-label="Your question"/><button type="submit" aria-label="Send message">Send</button></form>
      </section>}
      <button type="button" className="chatbot-launcher" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-label={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}><span aria-hidden="true">{isOpen ? '×' : '✦'}</span>{!isOpen && <span className="chatbot-launcher-label">Ask me</span>}</button>
    </div>
  );
}

export default function Home() {
  // Keep the first client render identical to the server-rendered HTML.
  // The saved preference is restored in the effect after hydration.
  const [theme, setTheme] = useState('light');
  const [successMsg, setSuccessMsg] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');

  useEffect(() => {
    // 1. Dynamic Backend IP Tracking
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ip: data.ip,
            country: data.country_name,
            city: data.city,
            page: window.location.pathname,
            referrer: document.referrer || 'Direct'
          })
        });
      })
      .catch(err => console.error('Tracking blocked or failed', err));

    // 2. Scroll Spy
    const updateActiveSectionOnScroll = () => {
      const sections = document.querySelectorAll('.section-card');
      const navLinks = document.querySelectorAll('.nav-link');
      let currentSectionId = '';
      const scrollPosition = window.scrollY + 130;

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          currentSectionId = section.getAttribute('id');
        }
      });

      if (currentSectionId) {
        navLinks.forEach(link => {
          link.classList.remove('active-nav');
          if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active-nav');
          }
        });
      }
    };
    
    window.addEventListener('scroll', updateActiveSectionOnScroll);
    updateActiveSectionOnScroll();

    // 3. Restore the selected portfolio theme.
    const savedTheme = localStorage.getItem('portfolioTheme');
    const activeTheme = ['midnight', 'light', 'terminal'].includes(savedTheme) ? savedTheme : 'light';
    setTheme(activeTheme);
    document.body.classList.toggle('theme-terminal', activeTheme === 'terminal');
    document.body.classList.toggle('theme-graphite', activeTheme === 'graphite');
    document.body.classList.toggle('theme-light', activeTheme === 'light');

    return () => window.removeEventListener('scroll', updateActiveSectionOnScroll);
  }, []);

  const toggleTheme = () => {
    const themes = ['light', 'midnight', 'terminal'];
    const newTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
    setTheme(newTheme);
    localStorage.setItem('portfolioTheme', newTheme);
    document.body.classList.toggle('theme-terminal', newTheme === 'terminal');
    document.body.classList.toggle('theme-graphite', newTheme === 'graphite');
    document.body.classList.toggle('theme-light', newTheme === 'light');
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      projectType: formData.get('projectType'),
      budget: formData.get('budget')
    };

    // 1. Send via original EmailJS service
    if (window.emailjs) {
      window.emailjs.sendForm('service_2xgrqht', 'template_y9q2kqb', form)
        .catch(err => console.error("EmailJS error:", err));
    }

    // 2. Save dynamically into our Admin Database
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setSuccessMsg(true);
        form.reset();
        setTimeout(() => setSuccessMsg(false), 5000);
      } else {
        alert('⚠️ Failed to send message.');
      }
    } catch (err) {
      alert('⚠️ Error sending message.');
    }
  };

  const handleDownloadCV = (e) => {
    e.preventDefault();
    window.print();
  };

  const filteredProjects = filterCategory === 'All' 
    ? ALL_PROJECTS 
    : ALL_PROJECTS.filter(p => p.category === filterCategory);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([PERSON_SCHEMA, SOFTWARE_SCHEMA]) }}
      />

      {/* EmailJS SDK */}
      <Script 
        src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js" 
        strategy="lazyOnload"
        onLoad={() => {
          if (window.emailjs) window.emailjs.init("HnSBdvqnFQ7uxii9G");
        }}
      />

      {/* Case Study Pop-up Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <header>
        <div className="header-container">
          <div className="logo">
            <a className="logo-mark name-animation" href="#home" aria-label="Lami Chemeda Kitila - Home">
              <span className="name-animation-text">
                <strong>Lami Chemeda Kitila</strong>
              </span>
            </a>
          </div>
          <nav id="navbar">
            <a href="#about" className="nav-link" data-section="about">About</a>
            <a href="#services" className="nav-link" data-section="services">Services</a>
            <a href="#skills" className="nav-link" data-section="skills">Skills</a>
            <a href="#projects" className="nav-link" data-section="projects">Projects</a>
            <a href="#experience" className="nav-link" data-section="experience">Experience</a>
            <a href="#certificates" className="nav-link" data-section="certificates">Certificates</a>
            <a href="#contact" className="nav-link nav-contact" data-section="contact">Contact</a>
            <button id="themeToggle" className="nav-link theme-toggle" onClick={toggleTheme} aria-label={`Switch theme from ${theme === 'terminal' ? 'dark' : theme}`} title="Cycle Light, Midnight, and Dark themes">Theme</button>
            <a href="#contact" className="nav-link nav-hire" data-section="contact">Hire me</a>
          </nav>
        </div>
      </header>

      <div className="main-grid">
        {/* left profile card (developer vibe) */}
        <aside className="profile-card">
          <div className="profile-photo-frame">
            <span className="profile-photo-ring" aria-hidden="true" />
            <img src="/images/graduate photo.jpg" alt="Lami Chemeda Kitila" />
          </div>
          <span className="hero-photo-badge hero-photo-badge-work"><i />Currently at OTech</span>
          <span className="hero-photo-badge hero-photo-badge-focus"><b>ERP</b> · AI engineering</span>
        </aside>

        <div className="portfolio-stats" aria-label="Portfolio highlights">
          <div className="portfolio-stat"><strong>8+</strong><span>Odoo modules</span></div>
          <div className="portfolio-stat"><strong>3.86</strong><span>IT degree CGPA</span></div>
          <div className="portfolio-stat"><strong>20+</strong><span>Technologies</span></div>
          <div className="portfolio-stat"><strong>7+</strong><span>Projects</span></div>
        </div>

        {/* right side: sections stacked for scroll spy */}
        <div className="sections-stack">
          {/* HOME SECTION */}
          <section id="home" className="section-card" data-section="home">
            <p className="hero-hello"><span aria-hidden="true" />Currently building at OTech</p>
            <h2 className="hero-name">Lami Chemeda Kitila</h2>
            <p className="hero-role">Software Developer &amp; AI Engineer</p>
            <p className="hero-lead">At OTech, I build Odoo ERP solutions for inventory, sales, procurement, HR, fleet, and MRP, Maintenace and Quality. I also develop AI, web, backend, and mobile applications.</p>
            <div className="hero-actions" aria-label="Portfolio shortcuts">
              <a className="hero-action hero-action-primary" href="#projects">View my work</a>
              <a className="hero-action hero-action-secondary" href="#download" onClick={handleDownloadCV}>Download CV</a>
            </div>
            <div className="hero-socials" aria-label="Social links">
              <a href="https://github.com/Lami-Chemeda" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://ethiopian-government-online-voting.onrender.com/" target="_blank" rel="noopener noreferrer">Live voting system</a>
              <a href="https://www.linkedin.com/in/lami-chemeda" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://t.me/akkakeefanjiraadhedhuga" target="_blank" rel="noopener noreferrer">Telegram</a>
              <a href="mailto:lami28807@gmail.com">Email</a>
            </div>
          </section>

          <section id="services" className="section-card full-section" data-section="services">
            <span className="section-kicker">Services</span>
            <h2 className="section-title">What I work on</h2>
            <p className="section-intro">Software work across business operations, AI, and full-stack applications.</p>
            <div className="focus-grid service-grid">
              <article className="focus-item"><span aria-hidden="true">⚙️</span><div><h3>Odoo ERP</h3><p>Inventory, sales, procurement, HR,  Maintenace, Quality, fleet, and MRP workflows at OTech.</p></div></article>
              <article className="focus-item"><span aria-hidden="true">🧠</span><div><h3>AI engineering</h3><p>Applying software and AI techniques to practical business problems.</p></div></article>
              <article className="focus-item"><span aria-hidden="true">🌐</span><div><h3>Web and mobile apps</h3><p>Full-stack, backend, database, and cross-platform mobile development.</p></div></article>
              <article className="focus-item"><span aria-hidden="true">🔌</span><div><h3>Backend and APIs</h3><p>REST APIs and backend services using Node.js, ASP.NET Core, and Django.</p></div></article>
              <article className="focus-item"><span aria-hidden="true">🗄️</span><div><h3>Databases</h3><p>Working with MySQL, PostgreSQL, MongoDB, and SQL Server.</p></div></article>
              <article className="focus-item"><span aria-hidden="true">🛠️</span><div><h3>Consulting and fixes</h3><p>Freelance consulting and bug fixing for web, mobile, and ERP projects.</p></div></article>
            </div>
            <div className="terminal-showcase"><h3>Interactive developer terminal</h3><DevTerminal /></div>
          </section>

          {/* ABOUT SECTION */}
          <section id="about" className="section-card" data-section="about">
            <span className="section-kicker">About</span>
            <h2 className="section-title">About me</h2>
            <div className="about-copy">
              <p className="premium-text">I’m Lami Chemeda Kitila, a software developer and AI engineer at OTech in Addis Ababa. I work on Odoo ERP modules for inventory, sales, procurement, HR, fleet, MRP, and other business operations.</p>
              <p className="premium-text">I also build full-stack web and mobile projects, including the Ethiopian Government Online Voting System, student registration systems, an employee résumé analyzer, and cross-platform mobile apps. I enjoy building useful software around real workflows and user needs.</p>
              <a className="hero-action hero-action-primary about-cta" href="#contact">Let’s talk</a>
            </div>
            <div className="info-grid">
              <div className="info-card">
                <div className="info-label">Name</div>
                <div className="info-value">Lami Chemeda Kitila</div>
              </div>
              <div className="info-card">
                <div className="info-label">Location</div>
                <div className="info-value">Addis Ababa, Ethiopia</div>
              </div>
              <div className="info-card">
                <div className="info-label">Role</div>
                <div className="info-value">Software Developer &amp; AI Engineer, OTech</div>
              </div>
              <div className="info-card">
                <div className="info-label">Education</div>
                <div className="info-value">BSc in Information Technology, MAU University</div>
              </div>
              <div className="info-card">
                <div className="info-label">CGPA</div>
                <div className="info-value">3.86</div>
              </div>
              <div className="info-card">
                <div className="info-label">Exit exam</div>
                <div className="info-value">68 / 100</div>
              </div>
            </div>
          </section>

          <section id="skills" className="section-card full-section" data-section="skills">
            <span className="section-kicker">Skills</span>
            <h2 className="section-title">Technologies and tools</h2>
            <p className="section-intro">Programming languages, frameworks, platforms, and databases from my portfolio.</p>
            <div className="tech-marquee" role="group" aria-label="Technologies used in Lami’s work">
              <div className="tech-marquee-track">
                {[0, 1].map((set) => <div className="tech-marquee-group" key={set} aria-hidden={set === 1 ? 'true' : undefined}>
                  {['Odoo ERP', 'Python', 'JavaScript', 'C#', 'ASP.NET Core', 'Node.js', 'React Native', 'Django', 'MySQL', 'PostgreSQL', 'MongoDB', 'REST APIs'].map((technology) => <span className="tech-marquee-item" key={`${set}-${technology}`}>{technology}</span>)}
                </div>)}
              </div>
            </div>
            <div className="technology-groups">
              <div className="technology-group"><h4>Programming Languages</h4><div className="technology-list">{['Python', 'JavaScript', 'C#', 'Java', 'C++', 'PHP', 'SQL'].map(item => <span key={item}>{item}</span>)}</div></div>
              <div className="technology-group"><h4>Backend &amp; ERP</h4><div className="technology-list">{['Odoo', 'ASP.NET Core', 'Node.js', 'Express.js', 'Django', 'REST APIs'].map(item => <span key={item}>{item}</span>)}</div></div>
              <div className="technology-group"><h4>Frontend &amp; Mobile</h4><div className="technology-list">{['React', 'React Native', 'HTML', 'CSS', 'Tailwind CSS'].map(item => <span key={item}>{item}</span>)}</div></div>
              <div className="technology-group"><h4>Databases</h4><div className="technology-list">{['MySQL', 'PostgreSQL', 'MongoDB', 'SQL Server'].map(item => <span key={item}>{item}</span>)}</div></div>
              <div className="technology-group"><h4>Areas of work</h4><div className="technology-list">{['AI Engineering', 'Backend & APIs', 'Business Systems', 'Data & Databases'].map(item => <span key={item}>{item}</span>)}</div></div>
            </div>
            <p className="section-footnote">Udacity certificates: Programming, Data Analysis, and Android Development.</p>
          </section>

          {/* PORTFOLIO SECTION WITH SMART CATEGORY FILTERS */}
          <section id="projects" className="section-card full-section" data-section="projects">
            <span className="section-kicker">Portfolio</span>
            <h2 className="section-title">Featured projects</h2>
            <p className="section-intro">A selection of web, mobile, AI, and enterprise projects from my portfolio.</p>

            <div className="project-directory">
              <div className="directory-heading"><h3>Project directory</h3><span>{PROJECT_DIRECTORY.length} projects</span></div>
              <div className="directory-grid">{PROJECT_DIRECTORY.map((project) => {
                const linkedProject = ALL_PROJECTS.find((item) => item.id === project.projectId);
                return <article className="directory-card" key={project.title}>
                  <div className="directory-card-top"><span className="directory-icon">{project.type.includes('ERP') ? '⚙️' : project.type.includes('Mobile') ? '📱' : project.type.includes('AI') ? '🧠' : '▣'}</span><span className="directory-type">{project.type}</span></div>
                  <h4>{project.title}</h4><p>{project.description}</p>
                  <div className="technology-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  {linkedProject ? <button type="button" className="directory-action" onClick={() => setSelectedProject(linkedProject)}>View project details <span>↗</span></button> : <span className="directory-action directory-note">Project summary</span>}
                </article>;
              })}</div>
            </div>
            
            {/* Filter Tabs */}
            <div className="project-filters" role="group" aria-label="Filter projects by category">
              {['All', 'Enterprise & Gov', 'Mobile Apps', 'Web Platforms'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCategory(cat)}
                  className={`project-filter${filterCategory === cat ? ' is-active' : ''}`}
                  aria-pressed={filterCategory === cat}
                >
                  {cat === 'All' ? 'All' : cat === 'Enterprise & Gov' ? 'Enterprise' : cat === 'Mobile Apps' ? 'Mobile' : 'Web'}
                </button>
              ))}
            </div>

            {/* Filtered Grid */}
            <div className="project-grid">
              {filteredProjects.map((p) => (
                <div key={p.id} className="project-card" onClick={() => setSelectedProject(p)} style={{ cursor: 'pointer' }}>
                  <img src={p.img} alt={p.title} />
                  <div className="project-description"><strong>{p.title}</strong></div>
                  <span className="project-category">{p.category}</span>
                  <div className="project-description-text">{p.problem.substring(0, 100)}...</div>
                  {p.demoUrl && (
                    <div style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          background: 'rgba(16, 185, 129, 0.18)',
                          color: '#34D399',
                          border: '1px solid rgba(16, 185, 129, 0.45)',
                          borderRadius: '6px',
                          padding: '0.3rem 0.6rem',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          textDecoration: 'none',
                          boxShadow: '0 2px 8px rgba(16, 185, 129, 0.2)'
                        }}
                      >
                        Live Demo ↗
                      </a>
                    </div>
                  )}
                  <div className="tech-stack-row">
                    {p.tech.slice(0, 4).map(t => <span key={t} className="tech-badge">{t}</span>)}
                  </div>
                  <span className="project-link" style={{marginTop: 'auto'}}>View Case Study →</span>
                </div>
              ))}
            </div>
          </section>

          {/* RESUME SECTION */}
          <section id="experience" className="section-card full-section" data-section="experience">
            <span className="section-kicker">Resume</span>
            <h2 className="section-title">Experience and education</h2>
            
            <div className="resume-columns">
              <div className="resume-work">
              <h3>Work experience</h3>
              <ul style={{ listStyleType: 'none', paddingLeft: '1rem', borderLeft: '2px solid #3B82F6', marginLeft: '0.5rem' }}>
                <li className="experience-item" style={{ marginBottom: '1.2rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '-2.38rem', top: '1.3rem', width: '12px', height: '12px', background: '#60A5FA', borderRadius: '50%', boxShadow: '0 0 10px #60A5FA' }}></span>
                  <strong className="attractive-role" style={{ fontSize: '1.2rem' }}>Software Developer &amp; AI Engineer <span className="erp-badge">Odoo ERP</span></strong><br />
                  <span style={{ color: '#93C5FD', fontWeight: 'bold' }}>@ OTech Engineering and Solution Company</span><br />
                  <span style={{ fontSize: '0.85rem', color: '#94A3B8', display: 'inline-block', marginBottom: '0.3rem' }}><i>September 20, 2025 - Present</i></span><br />
                  <span className="premium-text" style={{ fontSize: '0.95rem' }}>Working on Odoo ERP modules for inventory, sales, procurement, HR, fleet, MRP, and other business operations, alongside software and AI engineering.</span>
                </li>
                <li className="experience-item" style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '-2.38rem', top: '1.3rem', width: '12px', height: '12px', background: '#60A5FA', borderRadius: '50%', boxShadow: '0 0 10px #60A5FA' }}></span>
                  <strong style={{ fontSize: '1.1rem', color: '#EDF2FF' }}>Project Development & Participation</strong> <span style={{ color: '#93C5FD' }}>@ MAU University</span><br />
                  <span style={{ fontSize: '0.85rem', color: '#94A3B8', display: 'inline-block', marginBottom: '0.3rem' }}><i>Since 2015 (E.C.)</i></span><br />
                  <span className="premium-text" style={{ fontSize: '0.9rem' }}>Active participant in university-level project development, coding bootcamps, and engineering initiatives.</span>
                </li>
              </ul>
              </div>

              <div className="resume-education">
            <h3>Education</h3>
            <p><span className="highlight-text">🎓 Education:</span> BSc in Information Technology, MAU University</p>
            <p><span className="highlight-text">📊 CGPA:</span> 3.86</p>
            <p><span className="highlight-text">📝 Exit exam:</span> 68 / 100</p>
              </div>
            </div>
          </section>

          <section id="certificates" className="section-card full-section" data-section="certificates">
            <span className="section-kicker">Certificates</span>
            <h2 className="section-title">Udacity Certificates</h2>
            <p className="section-intro">Certificates in Android development, programming, and data analysis.</p>
            <div className="certificate-grid">
              <figure className="certificate-card"><img src="/images/Screenshot 2025-02-12 085712.png" alt="Udacity Android Developer certificate" loading="lazy" /><figcaption><strong>Android Developer</strong><span>Udacity Certificate</span></figcaption></figure>
              <figure className="certificate-card"><img src="/images/Screenshot 2025-02-12 085754.png" alt="Udacity Programming certificate" loading="lazy" /><figcaption><strong>Programming</strong><span>Udacity Certificate</span></figcaption></figure>
              <figure className="certificate-card"><img src="/images/Screenshot 2025-02-12 085734.png" alt="Udacity Data Analysis certificate" loading="lazy" /><figcaption><strong>Data Analysis</strong><span>Udacity Certificate</span></figcaption></figure>
            </div>
          </section>

          {/* CONTACT SECTION WITH SMART FREELANCE INPUTS */}
          <section id="contact" className="section-card" data-section="contact">
            <span className="section-kicker">Contact</span>
            <h2 className="section-title">Let’s work together</h2>
            <p className="section-intro">Have a project or collaboration in mind? Send me a message.</p>
            <div className="contact-layout">
              <div className="contact-details">
            <p className="premium-text"><span className="highlight-text">📞 Phone:</span> +251 920939012 / +251 983664549 &nbsp;|&nbsp; <span className="highlight-text">📧 Email:</span> lami28807@gmail.com</p>
            <p className="premium-text"><span className="highlight-text">💬 Telegram:</span> @akkakeefanjiraadhedhuga</p>
            <div className="social-links">
              <a href="https://github.com/Lami-Chemeda" target="_blank" rel="noopener noreferrer">🐙 GitHub / Lami-Chemeda</a>
              <a href="https://github.com/Lami-Chemeda/Lami-Chemeda#readme" target="_blank" rel="noopener noreferrer">📖 GitHub Profile README</a>
              <a href="https://ethiopian-government-online-voting.onrender.com/" target="_blank" rel="noopener noreferrer">🗳️ Ethiopian Online Voting (Live)</a>
              <a href="https://lami-chemeda-github-io-75n7.vercel.app" target="_blank" rel="noopener noreferrer">🔗 Portfolio Website</a>
            </div>
              </div>
              <div className="contact-form-panel">
            <h3>Start a project or send a message</h3>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <input type="text" id="name" name="name" placeholder="Your Full Name" required />
                <input type="email" id="email" name="email" placeholder="Your Email Address" required />
              </div>
              
              {/* Freelance Specifiers */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <select name="projectType" style={{ width: '100%', background: '#0F172A', border: '1px solid #334155', borderRadius: '1rem', padding: '0.8rem', color: '#94A3B8', marginBottom: '1rem', fontFamily: 'inherit' }}>
                  <option value="General Inquiry">📌 Select Project Type...</option>
                  <option value="Custom Mobile App (iOS/Android)">📱 Custom Mobile App (RN / Node)</option>
                  <option value="Odoo ERP Development">⚙️ Odoo ERP Development</option>
                  <option value="AI Engineering">🧠 AI Engineering</option>
                  <option value="Enterprise Web Application">🌐 Enterprise Web Application (.NET/React)</option>
                  <option value="Backend API & Architecture">⚙️ Backend API & Architecture</option>
                  <option value="Database Optimization">💾 Database Design & Optimization</option>
                  <option value="Freelance Consulting / Bug Fix">🔧 Freelance Consulting / Bug Fix</option>
                </select>

                <select name="budget" style={{ width: '100%', background: '#0F172A', border: '1px solid #334155', borderRadius: '1rem', padding: '0.8rem', color: '#94A3B8', marginBottom: '1rem', fontFamily: 'inherit' }}>
                  <option value="Not Specified">💰 Estimated Budget...</option>
                  <option value="Less than $1,000">💵 Less than $1,000</option>
                  <option value="$1,000 - $3,000">💵 $1,000 - $3,000</option>
                  <option value="$3,000 - $5,000">💵 $3,000 - $5,000</option>
                  <option value="$5,000+ (Enterprise)">💵 $5,000+ (Enterprise Contract)</option>
                </select>
              </div>

              <textarea id="message" name="message" rows="4" placeholder="Describe your project requirements, scope, or collaboration ideas..." required></textarea>
              <button type="submit" style={{ fontSize: '1rem', padding: '1rem' }}>🚀 Send Project Request & Hire</button>
            </form>
            {successMsg && <p style={{ color: '#4ade80', marginTop: '1rem', fontWeight: 'bold', padding: '0.8rem', background: 'rgba(22, 101, 52, 0.3)', borderRadius: '8px', border: '1px solid #16a34a' }}>✓ Project request delivered successfully! I will contact you shortly.</p>}
              </div>
            </div>
          </section>

          {/* VISITOR ANALYTICS SECTION */}
          <section id="analytics" className="section-card" data-section="analytics" style={{ textAlign: 'center' }}>
            <span className="section-kicker">PORTFOLIO ACTIVITY</span>
            <h2 className="section-title" style={{ border: 'none', padding: 0, display: 'inline-block' }}>🌍 Global Reach & Analytics</h2>
            <p style={{ marginBottom: '1.5rem', color: '#CBD5E1', fontSize: '0.9rem' }}>Live tracking of visitors checking out my portfolio from around the world.</p>
            
            {/* Interactive 3D Globe Visitor Tracker */}
            <AnalyticsMap />
            
            <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#94A3B8' }}>Detailed backend analytics (devices, sessions, etc.) are monitored securely via Google Analytics.</p>
          </section>
        </div>
      </div>

      <footer>
        <p>© 2026 Lami Chemeda Kitila — Software Developer &amp; AI Engineer @ OTech</p>
      </footer>
      <PortfolioChatbot />
    </>
  );
}
