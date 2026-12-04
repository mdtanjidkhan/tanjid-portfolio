

"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const RESUME_PATH = "/Tanjid_MERN_Developer_Resume.pdf";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.243 16.243l.707.707M8.343 6.343l.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

export default function Navbar() {
  // next-themes owns the theme and the localStorage value.
  // Default dark and enableSystem={false} are set once in the ThemeProvider.
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Highlight the section that is currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    links.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyTop = document.body.getBoundingClientRect().top;
      const elementTop = element.getBoundingClientRect().top;
      window.scrollTo({
        top: elementTop - bodyTop - offset,
        behavior: "smooth",
      });
    }

    // close the mobile drawer after a link is clicked
    const drawerToggle = document.getElementById("portfolio-sidebar");
    if (drawerToggle && drawerToggle.checked) drawerToggle.checked = false;
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const renderNavLinks = () =>
    links.map((link) => {
      const isActive = activeSection === link.id;
      return (
        <li key={link.id}>
          <a
            href={`#${link.id}`}
            onClick={(e) => scrollToSection(e, link.id)}
            aria-current={isActive ? "true" : undefined}
            className={`rounded-none transition-all duration-300 md:border-b-2 ${
              isActive
                ? "bg-base-200 font-medium text-primary md:border-primary md:bg-transparent"
                : "md:border-transparent hover:text-primary"
            }`}
          >
            {link.label}
          </a>
        </li>
      );
    });

  return (
    <div className="fixed left-0 top-0 z-50 w-full bg-base-100/80 shadow-md backdrop-blur-md">
      <div className="drawer drawer-end">
        <input id="portfolio-sidebar" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content sticky top-0 z-40 flex flex-col">
          <div className="navbar w-full px-4 py-3 md:px-8">
            {/* Left: logo */}
            <div className="navbar-start">
              <a
                href="#home"
                onClick={(e) => scrollToSection(e, "home")}
                className="text-2xl font-bold tracking-wider text-secondary"
                aria-label="Tanjid Khan, back to top"
              >
                TK
              </a>
            </div>

            {/* Center: links (desktop only) */}
            <div className="navbar-center hidden md:flex">
              <ul className="menu menu-horizontal gap-2 px-1 font-medium">
                {renderNavLinks()}
              </ul>
            </div>

            {/* Right: resume (desktop), theme toggle, mobile menu button */}
            <div className="navbar-end gap-2">
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-primary btn-sm hidden md:inline-flex"
              >
                <DownloadIcon />
                Resume
              </a>

              <button
                type="button"
                onClick={toggleTheme}
                className="btn btn-ghost btn-circle"
                aria-label="Toggle theme"
              >
                {/* the icon appears only after mount, so the wrong icon never flashes */}
                {mounted && (theme === "dark" ? <SunIcon /> : <MoonIcon />)}
              </button>

              <label
                htmlFor="portfolio-sidebar"
                className="btn btn-ghost btn-circle drawer-button md:hidden"
                aria-label="Open menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
            </div>
          </div>
        </div>

        {/* Mobile sidebar */}
        <div className="drawer-side z-50 md:hidden">
          <label htmlFor="portfolio-sidebar" aria-label="Close menu" className="drawer-overlay"></label>
          <div className="menu flex min-h-full w-60 flex-col justify-between bg-base-200 p-6 text-base-content">
            <div>
              <div className="mb-8 flex items-center justify-between">
                <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-5 py-3 font-bold text-indigo-400 transition-all duration-300 hover:bg-indigo-500 hover:text-white">
                    <DownloadIcon />
                    Resume
                  </span>
                </a>
                <label htmlFor="portfolio-sidebar" className="btn btn-circle btn-ghost btn-sm" aria-label="Close menu">
                  ✕
                </label>
              </div>

              <ul className="menu menu-vertical gap-4 text-lg font-medium">
                {renderNavLinks()}
              </ul>
            </div>

            <div className="text-center text-xs opacity-50">
              © {new Date().getFullYear()} Tanjid Khan
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}