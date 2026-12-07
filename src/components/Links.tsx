"use client";

import { useEffect, useState } from "react";
import styles from "../styles/Links.module.css";

const Links = () => {
  const [hasScrolledIn, setHasScrolledIn] = useState(false);

  const links = [
    {
      href: "https://www.beatport.com/artist/stackpackers/1142861",
      label: "Beatport",
    },
    {
      href: "https://open.spotify.com/artist/6oPMjcVt82VYpcntvL2JqZ?si=UjX0Yg0hQ96CzT9vUlkBuw",
      label: "Spotify",
    },
    {
      href: "https://www.youtube.com/channel/UCDLU5AEO7qqnQXJPHlA9sPQ",
      label: "YouTube",
    },
    {
      href: "https://music.apple.com/us/artist/stackpackers/1698648603",
      label: "Apple Music",
    },
    {
      href: "https://www.soundcloud.com/stackpackers",
      label: "Soundcloud",
    },
    {
      href: "https://instagram.com/stackpackers",
      label: "Instagram",
    },
    {
      href: "https://www.tiktok.com/@stackpackers",
      label: "TikTok",
    },
    {
      href: "https://facebook.com/stackpackers",
      label: "Facebook",
    },
    {
      href: "https://music.amazon.com/artists/B0B63XG3MK/stackpackers",
      label: "Amazon Music",
    },
    {
      href: "https://stackpackers.bandcamp.com/",
      label: "Bandcamp",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const linksSection =
        document.querySelector("#links-section");

      if (!linksSection) return;

      const sectionRect =
        linksSection.getBoundingClientRect();

      if (
        sectionRect.top <= window.innerHeight &&
        sectionRect.bottom >= 0
      ) {
        setHasScrolledIn(true);
      }

      const linkElements = linksSection.querySelectorAll(
        `.${styles.link}`
      );

      linkElements.forEach((link) => {
        const linkRect = link.getBoundingClientRect();

        if (
          linkRect.top <= window.innerHeight &&
          linkRect.bottom >= 0
        ) {
          link.classList.add(styles.active);
        }
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      id="links-section"
      className={`${styles.linksSection} ${
        hasScrolledIn ? styles.visible : ""
      } flex flex-col items-center justify-center w-full md:w-[60vw] text-left mx-auto`}
      style={{
        color: "var(--neutral-white)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* SECTION HEADING */}

      <h2
        className="text-3xl md:text-4xl font-normal mb-4 text-center"
        style={{
          color: "var(--brand-yellow)",
          fontFamily: "var(--font-heading)",
          letterSpacing: "0.025em",
        }}
      >
        LINKS
      </h2>

      {/* LINKS CONTAINER */}

      <div className={`${styles.linksContainer} w-full`}>
        {links.map((link, index) => (
          <div
            key={link.label}
            className={`${styles.link} ${
              index % 2 === 0 ? styles.left : styles.right
            }`}
          >
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full cursor-pointer"
              style={{
                color: "var(--deep-black)",
                fontFamily: "var(--font-body)",
              }}
            >
              {link.label}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Links;