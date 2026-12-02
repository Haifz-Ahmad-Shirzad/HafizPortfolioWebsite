
// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Home,
  User,
  Code2,
  FolderGit2,
  Briefcase,
  Mail,
  FileDown,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

const Navbar = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMobileOpen]);

  const scrollTo = (event, id) => {
    // Preserve standard browser link behavior.
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const element = document.getElementById(id);

    if (element) {
      event.preventDefault();

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      element.scrollIntoView({
        behavior: prefersReducedMotion ? "instant" : "smooth",
      });

      setIsMobileOpen(false);
    }
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500
        ${
          isScrolled
            ? "bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 shadow-lg"
            : "bg-transparent"
        }
        `}
      >
        <div className="w-full px-4 mx-auto overflow-hidden max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 min-w-0">
            {/* Logo */}

            <a
              href="#home"
              onClick={(event) => scrollTo(event, "home")}
              aria-label="Hafiz Ahmad Shirzad - Home"
              className="flex items-center min-w-0 gap-2 group"
            >
              <div
                aria-hidden="true"
                className="flex items-center justify-center font-bold transition-all shadow-lg w-11 h-11 rounded-xl bg-linear-to-br from-neon to-neon-blue text-dark-900 shadow-neon/20 group-hover:scale-105"
              >
                HAS
              </div>

              <div className="leading-tight text-left ">
                <h2 className="text-sm font-semibold text-gradient dark:text-white font-display">
                  Hafiz Ahmad Shirzad
                </h2>

                <p className="text-xs font-semibold text-gradient dark:text-cyan-800">
                  Software Engineer
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}

            <div className="items-center hidden gap-1 xl:flex">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => scrollTo(event, link.id)}
                  aria-current={
                    activeSection === link.id
                      ? "location"
                      : undefined
                  }
                  className={`
                  relative px-4 py-2 rounded-full
                  text-sm font-medium
                  transition-all duration-300

                  ${
                    activeSection === link.id
                      ? "bg-neon/10 text-neon"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/4 dark:hover:bg-white/4"
                  }
                  `}
                >
                  {link.label}

                  {activeSection === link.id && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 w-1 h-1 -translate-x-1/2 rounded-full left-1/2 bg-neon"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Desktop Actions */}

            <div className="items-center hidden gap-3 lg:flex xl:flex">
              <ThemeToggle />

              <a
                href="#contact"
                onClick={(event) => scrollTo(event, "contact")}
                className="
                flex items-center gap-2
                px-5 py-2.5
                rounded-full
                bg-linear-to-r
                from-neon
                to-neon-blue
                text-dark-900
                font-semibold
                text-sm
                hover:scale-105
                transition-all
                "
              >
                <Mail
                  className="w-4 h-4"
                  aria-hidden="true"
                  focusable="false"
                />
                Hire Me
              </a>
            </div>

            {/* Mobile Actions */}

            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <ThemeToggle />

              <button
                id="mobile-menu-toggle"
                type="button"
                aria-label={
                  isMobileOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={isMobileOpen}
                aria-controls="mobile-navigation"
                onClick={() =>
                  setIsMobileOpen((previous) => !previous)
                }
                className="p-2 text-gray-500 rounded-lg dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/4 dark:hover:bg-white/5"
              >
                {isMobileOpen ? (
                  <X
                    className="w-6 h-6"
                    aria-hidden="true"
                    focusable="false"
                  />
                ) : (
                  <Menu
                    className="w-6 h-6"
                    aria-hidden="true"
                    focusable="false"
                  />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}

      <div
        id="mobile-navigation"
        aria-hidden={!isMobileOpen}
        inert={!isMobileOpen}
        className={`
        fixed inset-0 z-40 lg:hidden
        transition-all duration-300

        ${
          isMobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }
        `}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />

        <div
          role="navigation"
          aria-label="Mobile navigation"
          className={`
    absolute right-0 top-0
    h-full w-[85vw] max-w-sm
    p-6 pt-24

    bg-white text-gray-900
    dark:bg-dark-900 dark:text-white

    border-l border-gray-200
    dark:border-white/5

    transition-transform duration-300

    ${isMobileOpen ? "translate-x-0" : "translate-x-full"}
`}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => scrollTo(event, link.id)}
                  aria-current={
                    activeSection === link.id
                      ? "location"
                      : undefined
                  }
                  className={`
                    flex items-center gap-3
                    px-4 py-3
                    rounded-xl
                    transition-all

                    ${
                      activeSection === link.id
                        ? "bg-[#00ff88]/10 text-[#00ff88]"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                    }

                    `}
                >
                  <Icon
                    className="w-4 h-4"
                    aria-hidden="true"
                    focusable="false"
                  />

                  {link.label}
                </a>
              );
            })}

            <a
              href="/Hafiz_Ahmad_Shirzad_CV.pdf"
              download
              aria-label="Download Hafiz Ahmad Shirzad's CV (PDF)"
              className="
              flex items-center justify-center gap-2
              mt-4 px-4 py-3  w-[80%]

              rounded-xl
              border
              border-gray-200
              dark:border-white/10
              text-gray-600
              dark:text-gray-300
              hover:text-neon
              "
            >
              <FileDown
                className="w-4 h-4"
                aria-hidden="true"
                focusable="false"
              />
              Download CV
            </a>

            <a
              href="#contact"
              onClick={(event) => scrollTo(event, "contact")}
              className="
              flex items-center justify-center gap-2
              mt-2 px-5 py-3
              w-[80%]
              rounded-xl
              bg-linear-to-r
              from-neon
              to-neon-blue
              text-dark-900
              font-semibold
              "
            >
              <Mail
                className="w-4 h-4"
                aria-hidden="true"
                focusable="false"
              />
              Let's Connect
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
