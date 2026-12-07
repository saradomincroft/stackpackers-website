"use client";

import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

const navbarHeight = 60;

const sections = [
  { id: "hero-section", label: "HOME" },
  { id: "info-section", label: "INFO" },
  { id: "music-section", label: "BANGERS" },
  { id: "shows-section", label: "RAVES" },
  { id: "gallery-section", label: "PICS" },
  { id: "links-section", label: "LINKS" },
  { id: "contact-section", label: "CONTACT" },
];

const Navbar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const [activeLink, setActiveLink] =
    useState<string>("hero-section");

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  /* ========================================
     NAVBAR FADE-IN
  ======================================== */

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsVisible(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  /* ========================================
     NAVIGATION CLICK
  ======================================== */

  const handleClick = (
    sectionId: string,
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    setActiveLink(sectionId);
    setMenuOpen(false);

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  /* ========================================
     SCROLL DETECTION
  ======================================== */

  const handleScroll = useCallback(() => {
    const offset = 1;

    for (const { id } of sections) {
      const section = document.getElementById(id);

      if (section) {
        const rect = section.getBoundingClientRect();

        if (
          rect.top <= navbarHeight + offset &&
          rect.bottom >= window.innerHeight / 2
        ) {
          setActiveLink(id);
          break;
        }
      }
    }

    const scrollTop = window.scrollY;

    const docHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const scrollFraction =
      docHeight > 0
        ? Math.max(0, Math.min(scrollTop / docHeight, 1))
        : 0;

    setScrollProgress(scrollFraction * 100);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(handleScroll);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  /* ========================================
     NAVBAR BACKGROUND
  ======================================== */

  const navColor = `color-mix(
    in srgb,
    var(--deep-black),
    var(--midnight-blue) ${scrollProgress}%
  )`;

  return (
    <>
      {/* TOP NAV */}

      <nav
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-md transition-[opacity,background-color] duration-1000 ease-in-out"
        style={{
          backgroundColor: `color-mix(in srgb, ${navColor} 85%, transparent)`,
          opacity: isVisible ? 1 : 0,
          pointerEvents: isVisible ? "auto" : "none",
          fontFamily: "var(--font-body)",
        }}
      >
        {/* DESKTOP NAVIGATION */}

        <ul className="hidden md:flex justify-center items-center py-3 space-x-6 font-medium">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(id, e)}
                className={`cursor-pointer transition-colors duration-300 ${
                  activeLink === id
                    ? "text-[var(--brand-yellow)]"
                    : "text-[var(--neutral-white)] hover:text-[var(--brand-yellow)]"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* MOBILE HEADER */}

        <div className="md:hidden flex justify-between items-center p-3">
          <span />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-[var(--brand-yellow)] z-[100] cursor-pointer"
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* MOBILE SIDE NAV */}

      <div
        className="md:hidden fixed top-0 right-0 w-full h-full z-40 transition-transform duration-500"
        style={{
          transform: menuOpen
            ? "translateX(0)"
            : "translateX(100%)",
          backgroundColor: `color-mix(in srgb, ${navColor} 95%, transparent)`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          visibility: isVisible ? "visible" : "hidden",
          pointerEvents:
            menuOpen && isVisible
              ? "auto"
              : "none",
          fontFamily: "var(--font-body)",
        }}
      >
        <ul
          className="flex flex-col items-center space-y-4"
          style={{ marginTop: navbarHeight }}
        >
          {sections.map(({ id, label }) => (
            <li key={id} className="w-full">
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(id, e)}
                className={`block w-full text-center py-3 transition-colors ${
                  activeLink === id
                    ? "text-[var(--brand-yellow)] bg-[rgba(255,255,255,0.05)]"
                    : "text-[var(--neutral-white)] hover:text-[var(--brand-yellow)]"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;