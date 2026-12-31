
// src/components/Projects.jsx

import { useState } from "react";
import {
  ExternalLink,
  Github,
  Star,
  GitFork,
  Eye,
} from "lucide-react";

const projects = [
  {
    title: "Atlantic Oil & Lubricants Management System",
    description:
      "Warehouse staff record stock receipts, sales teams process orders and returns, and accountants track balances and export reports to PDF or Excel.",
    tags: ["Laravel", "PHP", "PostgreSQL", "Blade", "Eloquent ORM"],
    github: "https://github.com/Haifz-Ahmad-Shirzad/Sarafi-Management-System",
    live: "https://atlantic-oil-lubricants.up.railway.app/",
    stats: {
      stars: 2,
      forks: 0,
    },
    featured: true,
    color: "from-blue-500/20 to-indigo-500/20",
    borderColor: "border-blue-500/20",
    icon: "📦",
  },

  {
    title: "Afghanistan Weather Analytics",
    description:
      "An academic project that uses synthetic weather data to compare Afghan provinces and seasons. An ETL pipeline prepares the observations for a SQL Server data warehouse and a React dashboard.",
    tags: ["Python", "SQL Server", "T-SQL", "FastAPI", "React", "ETL"],
    github: "https://github.com/Haifz-Ahmad-Shirzad/afghanistan-weather-analytics",
    live: "https://afghanistan-weather-analytics-front.vercel.app/#warehouse",
    stats: {
      stars: 0,
      forks: 0,
    },
    featured: true,
    color: "from-emerald-500/20 to-cyan-500/20",
    borderColor: "border-emerald-500/20",
    icon: "🌦️",
  },

  {
    title: "Pharmaceutical Wholesale Management System",
    description:
      "A full-stack enterprise management system for pharmaceutical wholesalers. Includes authentication, role-based access control, product management, suppliers, purchases, inventory tracking, and REST APIs.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
    ],
    github: "https://github.com/Haifz-Ahmad-Shirzad",
    live: null,
    stats: {
      stars: 0,
      forks: 0,
    },
    featured: true,
    color: "from-emerald-500/20 to-cyan-500/20",
    borderColor: "border-emerald-500/20",
    icon: "💊",
  },

  {
    title: "Virtual Reality Landing Page",
    description:
      "A modern and immersive responsive landing page for a virtual reality platform, developed using React, Vite, Tailwind CSS, and JavaScript.",
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Haifz-Ahmad-Shirzad/VirtualRHafiz",
    live: "https://virtual-r-hafiz.vercel.app/",
    featured: true,
    icon: "🥽",
  },

  {
    title: "Atlantic Oil & Lubricants Website",
    description:
      "A responsive business website developed for Atlantic Oil & Lubricants to showcase company information, products, and services with a modern user interface.",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Design",
      "GitHub Pages",
    ],
    github:
      "https://github.com/Haifz-Ahmad-Shirzad/atlantic-oil-website",
    live:
      "https://haifz-ahmad-shirzad.github.io/atlantic-oil-website/",
    stats: {
      stars: 0,
      forks: 0,
    },
    featured: true,
    color: "from-blue-500/20 to-indigo-500/20",
    borderColor: "border-blue-500/20",
    icon: "🏭",
  },

  {
    title: "Portfolio Website",
    description:
      "My personal portfolio brings together projects, work experience, and education. Visitors can filter featured work, switch themes, and contact me through EmailJS.",
    tags: ["React", "Tailwind CSS", "Vite", "EmailJS", "Vercel"],
    github:
      "https://github.com/Haifz-Ahmad-Shirzad/HafizPortfolioWebsite",
    live: "https://hafiz-portfolio-website.vercel.app/",
    stats: {
      stars: 0,
      forks: 0,
    },
    featured: true,
    color: "from-orange-500/20 to-red-500/20",
    borderColor: "border-orange-500/20",
    icon: "🧾",
  },

  {
    title: "Premium Oils & Lubricants for Afghanistan",
    description:
      "A modern business website showcasing premium oil and lubricant products, product categories, and company contact information for customers in Afghanistan.",
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    github: null,
    live:
      "https://atlantic-oil-lubricants-ltd-staging.b12sites.com/",
    stats: {
      stars: 0,
      forks: 0,
    },
    featured: false,
    color: "from-teal-500/20 to-green-500/20",
    borderColor: "border-teal-500/20",
    icon: "🛢",
  },

  {
    title: "Zirak AI",
    description:
      "A chat application with searchable conversation history and a choice of AI providers. The React interface sends messages through an Express API to services including OpenAI and Gemini.",
    tags: ["React", "Tailwind CSS", "Node.js", "Express.js", "OpenAI", "Gemini"],
    github: "https://github.com/Haifz-Ahmad-Shirzad/zirak-ai",
    live: "https://zirak-ai.b12sites.com/",
    stats: {
      stars: 0,
      forks: 0,
    },
    featured: true,
    color: "from-violet-500/20 to-fuchsia-500/20",
    borderColor: "border-violet-500/20",
    icon: "🤖",
  },

  {
    title:
      "Hewad Wadan Construction Company Web & Mobile Application",
    description:
      "A final-year Computer Science project focused on developing web and mobile applications for a construction company, supporting digital business operations and construction project management.",
    tags: [
      "Requirement Engineering",
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind",
      "Payment Gateway",
      "Responsive Design",
      "React Native / Flutter",
    ],
    github: null,
    live: null,
    stats: {
      stars: 0,
      forks: 0,
    },
    featured: true,
    color: "from-violet-500/20 to-fuchsia-500/20",
    borderColor: "border-violet-500/20",
    icon: "🏪",
  },
];

const githubProfile =
  "https://github.com/Haifz-Ahmad-Shirzad";

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);

  const filteredProjects =
    filter === "featured"
      ? projects.filter((project) => project.featured)
      : projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative px-4 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <span className="font-medium tracking-widest uppercase text-neon-sm">
            Projects
          </span>

          <h2
            id="projects-heading"
            className="mt-3 mb-4 text-4xl font-bold md:text-5xl font-display"
          >
            <span className="text-white">Featured </span>
            <span className="text-gradient">Work</span>
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            A selection of software engineering projects by
            Hafiz Ahmad Shirzad, showcasing full-stack web
            development, responsive applications, artificial
            intelligence, and modern software technologies.
          </p>
        </div>

        {/* Filter */}
        <div
          role="group"
          aria-label="Filter projects"
          data-aos="fade-up"
          data-aos-delay="100"
          className="flex justify-center gap-3 mb-12"
        >
          {["all", "featured"].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              aria-controls="projects-grid"
              onClick={() => {
                setFilter(f);
                setHoveredIndex(null);
                setFocusedIndex(null);
              }}
              className={`px-6 py-2.5 rounded-full text-sm font-medium capitalize transition-all duration-300 ${
                filter === f
                  ? "bg-linear-to-r from-neon to-neon-blue text-dark-900 shadow-lg shadow-neon/20"
                  : "glass-card text-gray-400 hover:text-white hover:bg-white/4"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Accessible project count */}
        <span className="sr-only" role="status">
          Showing {filteredProjects.length} projects
        </span>

        {/* Projects Grid - Bento Style */}
        <div
          id="projects-grid"
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, i) => {
            const headingId = `project-heading-${projects.indexOf(project)}`;

            const hasLive =
              typeof project.live === "string" &&
              /^https?:\/\//i.test(project.live);

            const hasGithub =
              typeof project.github === "string" &&
              /^https?:\/\//i.test(project.github);

            const showOverlay =
              hasLive &&
              (hoveredIndex === i || focusedIndex === i);

            return (
              <article
                key={project.title}
                aria-labelledby={headingId}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className={`group relative rounded-3xl overflow-hidden transition-all duration-500 cursor-pointer ${
                  project.featured && i === 0
                    ? "lg:col-span-2 lg:row-span-2"
                    : ""
                }`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Background */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-linear-to-br ${project.color ?? ""}`}
                />

                <div
                  aria-hidden="true"
                  className={`absolute inset-0 border ${project.borderColor ?? ""} rounded-3xl`}
                />

                {/* Content */}
                <div className="relative flex flex-col h-full p-6 min-h-70">
                  {/* Project Icon/Preview */}
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center mb-4 text-2xl w-14 h-14 rounded-2xl glass-card"
                  >
                    {project.icon}
                  </div>

                  <div className="flex-1">
                    <h3
                      id={headingId}
                      className="mb-2 text-xl font-bold text-white transition-colors font-display group-hover:text-neon"
                    >
                      {project.title}
                    </h3>

                    <p className="mb-4 text-sm leading-relaxed text-gray-400">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div
                      role="group"
                      aria-label={`Technologies used in ${project.title}`}
                      className="flex flex-wrap gap-2 mb-4"
                    >
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs text-gray-300 rounded-full glass-card"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Star
                          className="w-4 h-4"
                          aria-hidden="true"
                          focusable="false"
                        />

                        <span className="sr-only">
                          Stars:
                        </span>

                        {project.stats?.stars ?? 0}
                      </span>

                      <span className="flex items-center gap-1">
                        <GitFork
                          className="w-4 h-4"
                          aria-hidden="true"
                          focusable="false"
                        />

                        <span className="sr-only">
                          Forks:
                        </span>

                        {project.stats?.forks ?? 0}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      {/* GitHub Link */}
                      {hasGithub && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={
                            project.github === githubProfile
                              ? "Hafiz Ahmad Shirzad on GitHub"
                              : `View ${project.title} source code on GitHub`
                          }
                          className="flex items-center justify-center text-gray-400 rounded-lg w-9 h-9 glass-card hover:text-neon"
                        >
                          <Github
                            className="w-4 h-4"
                            aria-hidden="true"
                            focusable="false"
                          />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  {hasLive && (
                    <div
                      className={`absolute inset-0 rounded-3xl transition-opacity duration-300 ${
                        showOverlay
                          ? "opacity-100"
                          : "opacity-0"
                      } pointer-events-none`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-dark-900 via-dark-900/50 to-transparent rounded-3xl"
                      />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} live website`}
                          onFocus={() => setFocusedIndex(i)}
                          onBlur={() => setFocusedIndex(null)}
                          className={`flex items-center gap-2 px-6 py-3 transition-all bg-white rounded-full text-dark-900font-semibold hover:shadow-xl ${
                            showOverlay
                              ? "pointer-events-auto"
                              : "pointer-events-none"
                          }`}
                        >
                          <Eye
                            className="w-4 h-4"
                            aria-hidden="true"
                            focusable="false"
                          />

                          View Project
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Button */}
        <div data-aos="fade-up" className="mt-12 text-center">
          <a
            href={githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View all projects on Hafiz Ahmad Shirzad's GitHub profile"
            className="px-8 py-3.5 rounded-full glass-card text-white font-semibold inline-flex items-center gap-2"
          >
            <Github
              className="w-5 h-5"
              aria-hidden="true"
              focusable="false"
            />

            View All on GitHub

            <ExternalLink
              className="w-4 h-4"
              aria-hidden="true"
              focusable="false"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
