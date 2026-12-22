import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Linkedin, Github, Award, GraduationCap, User, Code, BarChart3, Database, Brain, CodeIcon, Rocket, Download, Sparkles, ZapIcon, CodeSquare } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'experience', 'education', 'awards', 'conferences', 'community', 'contact'];
      const scrollY = window.scrollY + 100;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollY >= offsetTop && scrollY < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const cvUrl = `${import.meta.env.BASE_URL}Makoukam-Yvana-Rochinelle-CV.pdf`;

  const projects = [
    { title: 'Breast Cancer Classification', category: 'Machine Learning', description: 'A supervised learning system that evaluates diagnostic features to support accurate breast cancer tumor classification.', tags: ['Python', 'Scikit-learn', 'Pandas'], url: 'https://github.com/Rochinelle/Breast-Cancer-Prediction', icon: Brain },
    { title: 'Customer Churn Analysis', category: 'Predictive Analytics', description: 'An end-to-end analysis of customer behavior, risk factors, and predictive models to identify likely churn.', tags: ['Python', 'ML', 'Matplotlib'], url: 'https://github.com/Rochinelle/Telco-Customer-Churn-Prediction-Analysis', icon: BarChart3 },
    { title: 'DataViz Platform', category: 'Full-stack Application', description: 'A no-code analytics workspace that transforms uploaded datasets into interactive dashboards and actionable insights.', tags: ['React', 'Flask', 'SQLAlchemy'], url: 'https://data-viz-ashy.vercel.app/dashboard', icon: CodeIcon },
    { title: 'Power BI Dashboard', category: 'Business Intelligence', description: 'A decision-focused dashboard delivering clear KPIs, trend analysis, and executive-ready visual reporting.', tags: ['Power BI', 'DAX', 'SQL'], url: 'https://github.com/Rochinelle/Telco-Customer-Churn-Prediction-Analysis/blob/main/Telco-dashboard.jpeg', icon: Database },
  ];

  return (
    <div className="portfolio-shell">
      <header className="nav-shell">
        <nav className="nav-inner" aria-label="Primary navigation">
          <button className="brand-mark" onClick={() => scrollToSection('home')} aria-label="Go to home">
            <span>MYR</span>
          </button>
          <div className="nav-links">
            {['About', 'Projects', 'Experience', 'Education', 'Awards', 'Conferences', 'Community', 'Contact'].map((label) => (
              <button key={label} onClick={() => scrollToSection(label.toLowerCase())}>{label}</button>
            ))}
          </div>
          <a className="nav-cta" href="mailto:rochinelley@gmail.com">Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="availability"><span></span> Open to opportunities</div>
              <p className="eyebrow">DATA SCIENCE · MACHINE LEARNING · SOFTWARE</p>
              <h1>Makoukam Yvana<br /><em>Rochinelle.</em></h1>
              <p className="hero-lead">I turn complex data into clear decisions and build intelligent products that create measurable impact.</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => scrollToSection('projects')}>Explore my work <span>↘</span></button>
                <a className="text-button" href={cvUrl} download="Makoukam-Yvana-Rochinelle-CV.pdf"><Download size={17} /> Download CV</a>
              </div>
              <div className="hero-meta">
                <div><strong>5+</strong><span>Core projects</span></div>
                <div><strong>3</strong><span>Professional roles</span></div>
                <div><strong>8+</strong><span>Certifications</span></div>
              </div>
            </div>

            <div className="portrait-wrap">
              <div className="portrait-accent accent-one"></div>
              <div className="portrait-accent accent-two"></div>
              <div className="portrait-card">
                <img src={`${import.meta.env.BASE_URL}image/me1.jpg`} alt="Makoukam Yvana Rochinelle" />
                <div className="portrait-label"><span>Currently</span><strong>Computer Science Graduate</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section section-light">
          <div className="section-shell">
            <div className="section-heading">
              <div><span>01</span><p>ABOUT</p></div>
              <h2>Curious by nature.<br /><em>Analytical by practice.</em></h2>
            </div>
            <div className="about-grid">
              <p className="about-lead">I’m a Computer Science graduate focused on transforming raw information into meaningful insight. My work sits at the intersection of data, machine learning, and thoughtful digital experiences.</p>
              <div className="skills-grid">
                {[{ icon: Code, title: 'Development', text: 'Python · C++ · SQL · React' }, { icon: BarChart3, title: 'Analytics', text: 'Power BI · Excel · Tableau' }, { icon: Brain, title: 'Machine Learning', text: 'Scikit-learn · Modeling' }, { icon: Database, title: 'Data', text: 'Pandas · NumPy · DAX' }].map(({ icon: Icon, title, text }) => (
                  <article className="skill-card" key={title}><Icon size={22} /><h3>{title}</h3><p>{text}</p></article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section section-cream">
          <div className="section-shell">
            <div className="section-heading project-heading">
              <div><span>02</span><p>SELECTED WORK</p></div>
              <h2>Projects built to<br /><em>solve real problems.</em></h2>
            </div>
            <div className="project-grid">
              {projects.map(({ title, category, description, tags, url, icon: Icon }, index) => (
                <article className="project-card" key={title} onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}>
                  <div className={`project-visual visual-${index + 1}`}><div className="project-index">0{index + 1}</div><Icon size={46} strokeWidth={1.4} /></div>
                  <div className="project-content">
                    <p className="project-category">{category}</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="tag-row">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <span className="project-link">View project <b>↗</b></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section section-light">
          <div className="section-shell">
            <div className="section-heading">
              <div><span>03</span><p>EXPERIENCE</p></div>
              <h2>Professional<br /><em>experience.</em></h2>
            </div>
            <div className="timeline">
              <article className="timeline-item"><div className="timeline-date">Current</div><div className="timeline-main"><p>AFC</p><h3>Graphics Designer &amp; Web Developer</h3><span>Designed user-centered web interfaces and visual systems, collaborating with clients to deliver polished, practical digital solutions.</span></div></article>
              <article className="timeline-item"><div className="timeline-date">2024</div><div className="timeline-main"><p>InternPe</p><h3>Python Developer Intern</h3><span>Developed Python applications, automated workflows, and contributed to data processing solutions using modern libraries.</span></div></article>
              <article className="timeline-item"><div className="timeline-date">2023</div><div className="timeline-main"><p>Oasis</p><h3>Data Science Intern</h3><span>Performed exploratory analysis and reporting on analytical projects to uncover insights and support evidence-based decisions.</span></div></article>
            </div>
          </div>
        </section>

        <section id="education" className="section section-dark">
          <div className="section-shell">
            <div className="section-heading dark-heading">
              <div><span>04</span><p>EDUCATION & CERTIFICATIONS</p></div>
              <h2>Learning with<br /><em>long-term focus.</em></h2>
            </div>
            <div className="education-grid">
              <article className="degree-card"><GraduationCap size={32} /><p>2023 — 2026</p><h3>Bachelor of Science in Computer Science</h3><span>Kalinga Institute of Industrial Technology, India</span></article>
              <div className="certificate-grid">
                {[['Data Science Professional', 'IBM · Coursera'], ['Data Analyst Externship', 'Extern'], ['AI Workshop', 'Professional Workshop'], ['Introduction to AI', 'Great Learning'], ['Leadership Skills', 'HEC Paris']].map(([name, issuer]) => (
                  <article key={name} className="certificate-card"><Award size={18} /><div><h3>{name}</h3><p>{issuer}</p></div></article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="awards" className="section section-light">
          <div className="section-shell">
            <div className="section-heading">
              <div><span>05</span><p>AWARDS &amp; RECOGNITION</p></div>
              <h2>Celebrating work<br /><em>shared with the community.</em></h2>
            </div>
            <article className="award-feature">
              <div className="award-copy">
                <Award size={28} />
                <p className="project-category">Certificate of Achievement</p>
                <h3>DataViz Project</h3>
                <p>School of Computer Applications, KIIT Deemed to be University. Recognized through a university competition.</p>
              </div>
              <div className="award-gallery">
                <figure><img src={`${import.meta.env.BASE_URL}image/image1.jpeg`} alt="Yvana presenting the DataViz App project poster at KIIT" /><figcaption>Presenting the DataViz App project</figcaption></figure>
                <figure><img src={`${import.meta.env.BASE_URL}image/image2.jpeg`} alt="Yvana at the KIIT School of Computer Applications Project Expo 2026" /><figcaption>KIIT Project Expo 2026</figcaption></figure>
              </div>
            </article>
          </div>
        </section>

        <section id="conferences" className="section section-cream">
          <div className="section-shell">
            <div className="section-heading project-heading">
              <div><span>06</span><p>CONFERENCES &amp; FORUMS</p></div>
              <h2>Learning, connecting<br /><em>and sharing ideas.</em></h2>
            </div>
            <div className="conference-grid">
              <article className="conference-card">
                <a className="conference-preview" href={`${import.meta.env.BASE_URL}image/forum2.jpeg`} target="_blank" rel="noreferrer" aria-label="Open NAYEF 2026 certificate preview">
                  <img src={`${import.meta.env.BASE_URL}image/forum2.jpeg`} alt="Certificate of Participation for National Youth Economic Forum (NAYEF 2026)" />
                </a>
                <div className="conference-content">
                  <p className="project-category">2026 · Certificate of Participation</p>
                  <h3>National Youth Economic Forum (NAYEF 2026)</h3>
                  <p className="conference-meta"><strong>Organisations represented:</strong> Cameroon Youth Awards and UNDP Cameroon</p>
                  <p>Participated in a national youth economic forum, reflecting my interests in entrepreneurship, youth empowerment, innovation and economic development.</p>
                  <a className="primary-button conference-button" href={`${import.meta.env.BASE_URL}image/forum2.jpeg`} target="_blank" rel="noreferrer">View Certificate <span>↗</span></a>
                </div>
              </article>
              <article className="conference-card">
                <a className="conference-preview" href={`${import.meta.env.BASE_URL}image/forum1.jpeg`} target="_blank" rel="noreferrer" aria-label="Open Build With Africa certificate preview">
                  <img src={`${import.meta.env.BASE_URL}image/forum1.jpeg`} alt="Certificate of Participation for Build With Africa: AI and Africa's Digital Future" />
                </a>
                <div className="conference-content">
                  <p className="project-category">July 18, 2026 · Virtual Global Convening</p>
                  <h3>Build With Africa: AI &amp; Africa&apos;s Digital Future</h3>
                  <p className="conference-meta"><strong>Organiser:</strong> African Diaspora Youth Hub (ADYH)<br /><strong>Credential:</strong> Certificate of Participation</p>
                  <p>Participated in a global convening focused on artificial intelligence, Africa&apos;s digital transformation and practical technological solutions.</p>
                  <a className="primary-button conference-button" href={`${import.meta.env.BASE_URL}image/forum1.jpeg`} target="_blank" rel="noreferrer">View Certificate <span>↗</span></a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="community" className="section section-light">
          <div className="section-shell">
            <div className="section-heading project-heading">
              <div><span>07</span><p>COMMUNITY ENGAGEMENT</p></div>
              <h2>Building connections.<br /><em>Making a difference.</em></h2>
            </div>
            <div className="conference-grid">
              <article className="conference-card">
                <a className="conference-preview" href={`${import.meta.env.BASE_URL}image/com.jpg`} target="_blank" rel="noreferrer" aria-label="Open HarmonY 2025 Certificate of Recognition">
                  <img src={`${import.meta.env.BASE_URL}image/com.jpg`} alt="Certificate of Recognition for HarmonY 2025" />
                </a>
                <div className="conference-content">
                  <p className="project-category">April 4, 2025 · Certificate of Recognition</p>
                  <h3>HarmonY 2025 – A Collective Jamming Session</h3>
                  <p className="conference-meta"><strong>Organisation:</strong> KIIT International Students’ Society<br /><strong>Role:</strong> Coordination Team Member<br /><strong>Location:</strong> Bhubaneswar, India</p>
                  <p>Contributed to the coordination of a multicultural event celebrating music, dance and cultural unity. Collaborated within an international student community and received a Certificate of Recognition for my contributions.</p>
                  <a className="primary-button conference-button" href={`${import.meta.env.BASE_URL}image/com.jpg`} target="_blank" rel="noreferrer">View Certificate <span>↗</span></a>
                </div>
              </article>
              <article className="conference-card">
                <a className="conference-preview" href={`${import.meta.env.BASE_URL}image/image4.jpeg`} target="_blank" rel="noreferrer" aria-label="Open Art of Giving Movement Certificate of Membership">
                  <img src={`${import.meta.env.BASE_URL}image/image4.jpeg`} alt="Certificate of Membership for the Art of Giving Movement" />
                </a>
                <div className="conference-content">
                  <p className="project-category">June 1, 2024 · Certificate of Membership</p>
                  <h3>Art of Giving Movement</h3>
                  <p className="conference-meta"><strong>Role:</strong> Member<br /><strong>Credential:</strong> Certificate of Membership</p>
                  <p>Joined a movement promoting kindness, compassion, generosity and social responsibility.</p>
                  <a className="primary-button conference-button" href={`${import.meta.env.BASE_URL}image/image4.jpeg`} target="_blank" rel="noreferrer">View Certificate <span>↗</span></a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-shell contact-inner">
            <p>HAVE A PROJECT IN MIND?</p>
            <h2>Let&apos;s build something<br /><em>meaningful together.</em></h2>
            <div className="contact-actions">
              <a className="primary-button" href="mailto:rochinelley@gmail.com"><Mail size={18} /> Email me <span>↗</span></a>
              <a className="social-button" href="https://www.linkedin.com/in/makoukam-yvana-rochinelle-b237a233a" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <a className="social-button" href="https://github.com/Rochinelle" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><div><strong>MYR.</strong><p>© 2026 Makoukam Yvana Rochinelle</p><button onClick={() => scrollToSection('home')}>Back to top ↑</button></div></footer>
    </div>
  );
}

export default App;
