
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Download,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  UserRound,
  Database,
  Monitor,
  Server,
  GitBranch,
  Braces,
  Smartphone,
  Phone,
} from "lucide-react";
import "./App.css";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus(error.message || "Unable to send message.");
    } finally {
      setLoading(false);
    }
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  const roles = [
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Web Developer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          RAMU<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO SECTION */}
      <main id="home" className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="intro">HELLO, I'M</p>

          <h1>
            <span> Ramu </span> Prasad <span>Patel</span>
          </h1>

          <h2>
            I'm a <span key={roleIndex}>{roles[roleIndex]}</span>
          </h2>

          <p className="description">
            I build modern, responsive and user-friendly web applications using
            the MERN Stack. I love turning creative ideas into real-world
            digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Work <ArrowUpRight size={19} />
            </a>

            <a href="/resume.pdf" download className="secondary-button">
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/siddharthapatel1452-cell"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>

            <a
              href="https://www.linkedin.com/in/ram-prasad-patel-79164037b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <UserRound />
            </a>

            <a
              href="mailto:ramuprasadpatel.25cse@sonatech.ac.in"
              aria-label="Email"
            >
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* PROFILE AREA */}
        <motion.div
          className="hero-image-area"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="glow-circle"></div>

          <div className="profile-circle">
            <img src="mypic.jpeg" alt="Ramu Prasad Patel" />
          </div>

          <div className="floating-card card-one">
            <Code2 size={20} />
            <span>Clean Code</span>
          </div>

          <div className="floating-card card-two">
            <span className="green-dot"></span>
            <span>Building Projects</span>
          </div>
        </motion.div>
      </main>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section">
        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="about-container">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-image-box">
              <img
                src="about.jpeg"
                alt="Ramu Prasad Patel"
                className="about-profile-photo"
              />
            </div>

            <div className="about-decoration"></div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>I'm a passionate Full Stack Developer</h3>

            <p>
              Hello! I'm Ramu Prasad Patel, a passionate web developer
              interested in creating modern and user-friendly web applications.
            </p>

            <p>
              I have completed Full Stack Web Development training and learned
              the MERN Stack, including MongoDB, Express.js, React.js and
              Node.js.
            </p>

            <p>
              My goal is to become a professional Full Stack Developer, work on
              real-world projects and continuously improve my coding skills.
            </p>

            <div className="about-details">
              <div>
                <span>01.</span>
                <strong>Problem Solving</strong>
              </div>

              <div>
                <span>02.</span>
                <strong>Web Development</strong>
              </div>

              <div>
                <span>03.</span>
                <strong>Continuous Learning</strong>
              </div>
            </div>

            <a href="#contact" className="primary-button">
              Let's Connect <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="skills-section">
        <div className="section-heading">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>
            My <span>Skills</span>
          </h2>
          <p className="section-description">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        <div className="skills-grid">
          {[
            {
              name: "HTML5",
              category: "Frontend",
              icon: Code2,
              description: "Building structured web pages.",
            },
            {
              name: "CSS3",
              category: "Frontend",
              icon: Monitor,
              description: "Creating responsive designs.",
            },
            {
              name: "JavaScript",
              category: "Programming",
              icon: Braces,
              description: "Building interactive applications.",
            },
            {
              name: "React.js",
              category: "Frontend",
              icon: Code2,
              description: "Creating dynamic user interfaces.",
            },
            {
              name: "Node.js",
              category: "Backend",
              icon: Server,
              description: "Building server-side applications.",
            },
            {
              name: "Express.js",
              category: "Backend",
              icon: GitBranch,
              description: "Developing REST APIs.",
            },
            {
              name: "MongoDB",
              category: "Database",
              icon: Database,
              description: "Storing and managing data.",
            },
            {
              name: "Responsive Design",
              category: "Design",
              icon: Smartphone,
              description: "Websites for all screen sizes.",
            },
          ].map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                className="skill-card"
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                <div className="skill-icon">
                  <Icon size={30} />
                </div>

                <span className="skill-category">{skill.category}</span>

                <h3>{skill.name}</h3>

                <p>{skill.description}</p>

                <div className="skill-line"></div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="projects-section">
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p className="section-description">
            Some applications I am building with modern web technologies.
          </p>
        </div>

        <div className="projects-grid">
          {[
            {
              number: "01",
              name: "NoteX",
              category: "Notes Management App",
              description:
                "A notes application where users can create, edit, delete and manage their personal notes.",
              technologies: ["React", "Node.js", "Express", "MongoDB"],
              status: "In Development",
              style: "project-green",
              github: "https://github.com/siddharthpatel1452-cell/-notex",
            },
            {
              number: "02",
              name: "Interest Calculator",
              category: "Finance Web Application",
              description:
                "A simple and compound interest calculator with an easy-to-use interface.",
              technologies: ["React", "JavaScript", "CSS"],
              status: "Planned",
              style: "project-blue",
            },
            {
              number: "03",
              name: "Task Manager",
              category: "Productivity Application",
              description:
                "A task management application to organize daily activities and track task progress.",
              technologies: ["React", "Node.js", "Express", "MongoDB"],
              status: "Planned",
              style: "project-purple",
            },
          ].map((project) => (
            <motion.div
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              <div className={`project-preview ${project.style}`}>
                <span className="project-number">PROJECT {project.number}</span>

                <div className="project-preview-icon">
                  <Code2 size={65} />
                </div>

                <h3>{project.name}</h3>

                <span className="preview-category">{project.category}</span>
              </div>

              <div className="project-info">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <span className="project-status">{project.status}</span>
                </div>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {/* PROJECT ACTIONS */}
                <div className="project-actions">
                  {project.name === "NoteX" ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View GitHub <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <a href="#contact">
                      Link coming soon <ArrowUpRight size={17} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact-section">
        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>
            Contact <span>Me</span>
          </h2>
          <p className="section-description">
            Have an opportunity or project? Let's connect!
          </p>
        </div>

        <div className="contact-container">
          <a href="tel:+9779811148164" className="contact-card">
            <div className="contact-icon">
              <Phone size={27} />
            </div>
            <div>
              <h3>Phone Number</h3>
              <p>+977 9811148164</p>
            </div>
            <ArrowUpRight />
          </a>

          <a
            href="mailto:siddharthapatel453@gmail.com"
            className="contact-card"
          >
            <div className="contact-icon">
              <Mail size={27} />
            </div>
            <div>
              <h3>Email Address</h3>
              <p>siddharthapatel453@gmail.com</p>
            </div>
            <ArrowUpRight />
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-icon">
              <span style={{ fontWeight: "bold", fontSize: "28px" }}>f</span>
            </div>
            <div>
              <h3>Facebook Profile</h3>
              <p>Connect with me on Facebook</p>
            </div>
            <ArrowUpRight />
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send Me a Message</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && <p>{status}</p>}
        </form>
      </section>

      {/* BOTTOM TECH STACK */}
      <section className="tech-stack">
        <p>TECHNOLOGIES I WORK WITH</p>
        <div className="tech-items">
          <span>HTML5</span>
          <span>CSS3</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
        </div>
      </section>
    </div>
  );
}

export default App;
