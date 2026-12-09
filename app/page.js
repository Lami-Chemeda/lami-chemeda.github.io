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
  jobTitle: 'Software Developer and AI Engineer',
  description:
    'Software developer and AI engineer building business software and ERP solutions at OTech. Creator of the Ethiopian Government Online Voting System.',
  url: 'https://lami-chemeda-github-io-75n7.vercel.app',
  sameAs: [
    'https://github.com/Lami-Chemeda',
    'https://github.com/Lami-Chemeda/Lami-Chemeda#readme',
    'https://www.linkedin.com/in/lami-chemeda',
    'https://ethiopian-government-online-voting.onrender.com/'
  ],
  knowsAbout: [
    'Ethiopian Government Online Voting System',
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
    name: 'Lami Chemeda',
    url: 'https://github.com/Lami-Chemeda'
  },
  description:
    'A secure, high-concurrency nationwide supervisory and electronic voting system engineered for the Ethiopian Government by Lami Chemeda.'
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

export default function Home() {
  const [theme, setTheme] = useState('midnight');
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
            city: data.city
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

    // 3. Theme Check
    const savedTheme = localStorage.getItem('portfolioTheme');
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === 'emerald') document.body.classList.add('theme-emerald');
    }

    return () => window.removeEventListener('scroll', updateActiveSectionOnScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'midnight' ? 'emerald' : 'midnight';
    setTheme(newTheme);
    localStorage.setItem('portfolioTheme', newTheme);
    if (newTheme === 'emerald') {
      document.body.classList.add('theme-emerald');
    } else {
      document.body.classList.remove('theme-emerald');
    }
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
    alert("📄 Preparing Lami Chemeda Kitila's resume...\n\nExperience: 5+ Years @ OTech\nCertifications: Udacity Verified\nStatus: Available for Enterprise & Freelance Contracts.");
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

      <header className="site-header">
        <div className="header-container">
          <a className="brand" href="#home" aria-label="Lami Chemeda Kitila home"><span className="brand-mark">LK</span><span>Lami Chemeda Kitila<small>Software Developer · AI Engineer</small></span></a>
          <nav id="navbar" aria-label="Main navigation">
            <a href="#home" className="nav-link">Home</a><a href="#about" className="nav-link">About</a><a href="#portfolio" className="nav-link">Projects</a><a href="#resume" className="nav-link">Experience</a><a href="#contact" className="nav-link">Contact</a>
            <button id="themeToggle" className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">◐</button>
            <button onClick={handleDownloadCV} className="nav-cta">Print résumé</button>
          </nav>
        </div>
      </header>

      <main className="portfolio-shell">
        <section id="home" className="hero section-card" data-section="home">
          <div className="hero-copy">
            <span className="eyebrow"><span className="status-dot"/> Software Developer &amp; AI Engineer · OTech</span>
            <h1>Building practical software for <span>real business work.</span></h1>
            <p>I’m Lami Chemeda Kitila, a software developer and AI engineer working on Odoo ERP at OTech. I help connect business processes with useful, reliable software—from inventory and sales to procurement, HR, fleet, and MRP.</p>
            <div className="hero-actions"><a className="button-primary" href="#portfolio">Explore my work <span>↗</span></a><a className="button-secondary" href="#contact">Get in touch</a><button className="text-button" onClick={handleDownloadCV}>Print résumé</button></div>
            <div className="hero-proof"><div><strong>Odoo ERP</strong><span>Business workflows</span></div><div><strong>AI + software</strong><span>Product minded engineering</span></div><div><strong>Addis Ababa</strong><span>Ethiopia</span></div></div>
          </div>
          <div className="hero-visual"><div className="portrait-frame"><img src="/images/graduate photo.jpg" alt="Lami Chemeda Kitila"/><div className="portrait-caption"><span className="status-dot"/> Currently building at OTech</div></div><div className="orbit-card"><span>ERP modules</span><strong>Inventory · Sales · HR</strong><small>Procurement · Fleet · MRP</small></div><div className="hero-decoration">LK<span>✳</span></div></div>
        </section>

        <section id="about" className="section-card about-section" data-section="about">
          <div className="section-heading"><div><span className="eyebrow">A little about me</span><h2 className="section-title">Software that makes work flow.</h2></div><p>I work across software development, AI, and ERP—with a focus on making complex business processes clearer and easier to manage.</p></div>
          <div className="about-grid"><article className="about-story"><h3>Connecting people, process, and technology</h3><p>At OTech, I contribute to Odoo ERP work spanning core business operations. That means understanding how teams work, shaping the right system behavior, and building practical solutions that support day-to-day decisions.</p><p>Alongside ERP, I’m interested in AI and full-stack development—creating tools that are useful, maintainable, and designed around the people who use them.</p><div className="social-links"><a href="https://github.com/Lami-Chemeda" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/lami-chemeda" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></article><div className="module-panel"><span className="eyebrow">Current focus · Odoo ERP</span><div className="module-grid">{[['01','Inventory'],['02','Sales'],['03','Procurement'],['04','Human resources'],['05','Fleet'],['06','MRP']].map(([number,label])=><div className="module-item" key={label}><span>{number}</span><strong>{label}</strong><b>↗</b></div>)}</div><p>And other Odoo modules as business needs evolve.</p></div></div>
          <div className="skills-block"><div><span className="eyebrow">Tools &amp; technologies</span><h3>My working toolkit</h3></div><div className="skills">{['Odoo ERP','Python','AI / Machine Learning','JavaScript','React','Node.js','ASP.NET / C#','SQL & Databases','REST APIs','React Native','Git'].map(skill=><span className="skill-chip" key={skill}>{skill}</span>)}</div></div>
        </section>

        <section id="portfolio" className="section-card" data-section="portfolio">
          <div className="section-heading"><div><span className="eyebrow">Selected work</span><h2 className="section-title">Projects &amp; case studies</h2></div><p>A selection of software projects across enterprise systems, mobile apps, and web platforms.</p></div>
          <div className="filter-row" aria-label="Filter projects">{['All','Enterprise & Gov','Mobile Apps','Web Platforms'].map(cat=><button key={cat} onClick={()=>setFilterCategory(cat)} className={`filter-button ${filterCategory===cat?'is-active':''}`}>{cat}</button>)}</div>
          <div className="project-grid">{filteredProjects.map((p,index)=><button type="button" key={p.id} className="project-card" onClick={()=>setSelectedProject(p)} aria-label={`Read case study: ${p.title}`}><div className="project-image"><img src={p.img} alt=""/><span className="project-index">0{index+1}</span><span className="project-open">↗</span></div><div className="project-card-body"><span className="project-category">{p.category}</span><h3>{p.title}</h3><p className="project-description-text">{p.problem.substring(0,135)}{p.problem.length>135?'…':''}</p><div className="tech-stack-row">{p.tech.slice(0,3).map(t=><span key={t} className="tech-badge">{t}</span>)}</div><span className="project-link">View case study <b>↗</b></span></div></button>)}</div>
        </section>

        <section id="resume" className="section-card experience-section" data-section="resume"><div className="section-heading"><div><span className="eyebrow">Experience &amp; education</span><h2 className="section-title">What I’m working on</h2></div><button onClick={handleDownloadCV} className="button-secondary">Print résumé ↗</button></div><div className="timeline"><article className="timeline-item"><span className="timeline-marker"/><div className="timeline-meta"><strong>Current</strong><span>Odoo ERP · Business software</span></div><div><h3>Software Developer &amp; AI Engineer</h3><p className="timeline-company">OTech Company</p><p>Working across Odoo modules including inventory, sales, procurement, HR, fleet, MRP, and other business workflows.</p><div className="tech-stack-row">{['Odoo','ERP','AI','Software Development'].map(t=><span key={t} className="tech-badge">{t}</span>)}</div></div></article><article className="timeline-item"><span className="timeline-marker"/><div className="timeline-meta"><strong>Education</strong><span>Information Technology</span></div><div><h3>BSc in Information Technology</h3><p className="timeline-company">MAU University</p><p>Academic foundation in software, computing, and information systems.</p></div></article></div></section>

        <section id="contact" className="section-card contact-section" data-section="contact"><div className="contact-intro"><span className="eyebrow">Have a project in mind?</span><h2 className="section-title">Let’s build something useful.</h2><p>For software, AI, and ERP opportunities, send me a note. I’ll get back to you as soon as I can.</p><div className="contact-details"><a href="mailto:lami28807@gmail.com">lami28807@gmail.com ↗</a><a href="tel:+251920939012">+251 920 939 012</a><a href="https://github.com/Lami-Chemeda" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div><form className="contact-form" onSubmit={handleContactSubmit}><div className="form-row"><label>Your name<input type="text" name="name" placeholder="Name" required/></label><label>Email address<input type="email" name="email" placeholder="you@example.com" required/></label></div><div className="form-row"><label>What can I help with?<select name="projectType"><option value="General Inquiry">Choose a topic</option><option value="Odoo ERP Development">Odoo ERP development</option><option value="AI Engineering">AI engineering</option><option value="Enterprise Web Application">Enterprise web application</option><option value="Custom Mobile App (iOS/Android)">Mobile application</option><option value="Backend API & Architecture">Backend / API</option><option value="Collaboration">Other / collaboration</option></select></label><label>Budget (optional)<select name="budget"><option value="Not Specified">Prefer not to say</option><option value="Less than $1,000">Less than $1,000</option><option value="$1,000 - $3,000">$1,000 – $3,000</option><option value="$3,000 - $5,000">$3,000 – $5,000</option><option value="$5,000+ (Enterprise)">$5,000+</option></select></label></div><label>Message<textarea name="message" rows="5" placeholder="Tell me a little about what you’re building…" required/></label><button type="submit" className="button-primary">Send message <span>↗</span></button>{successMsg&&<p className="success-message" role="status">✓ Thanks for reaching out. Your message was sent successfully.</p>}</form></section>

        <section className="section-card terminal-section"><div><span className="eyebrow">A small interactive extra</span><h2 className="section-title">Explore from the terminal</h2></div><DevTerminal /></section>
        <section id="analytics" className="section-card analytics-section" data-section="analytics"><div className="section-heading"><div><span className="eyebrow">Around the world</span><h2 className="section-title">Portfolio reach</h2></div><p>Visitor activity from around the world.</p></div><AnalyticsMap /></section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Lami Chemeda Kitila · Software Developer &amp; AI Engineer at OTech</p>
      </footer>
    </>
  );
}
