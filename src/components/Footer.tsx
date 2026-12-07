"use client";

const socialLinks = [
  {
    href: "https://www.beatport.com/artist/stackpackers/1142861",
    src: "/img/icons/beatport.svg",
    alt: "Beatport",
  },
  {
    href: "https://open.spotify.com/artist/6oPMjcVt82VYpcntvL2JqZ?si=UjX0Yg0hQ96CzT9vUlkBuw",
    src: "/img/icons/spotify.svg",
    alt: "Spotify",
  },
  {
    href: "https://www.youtube.com/channel/UCDLU5AEO7qqnQXJPHlA9sPQ",
    src: "/img/icons/youtube.svg",
    alt: "YouTube",
  },
  {
    href: "https://www.soundcloud.com/stackpackers",
    src: "/img/icons/soundcloud.svg",
    alt: "SoundCloud",
  },
  {
    href: "https://music.apple.com/us/artist/stackpackers/1698648603",
    src: "/img/icons/apple.svg",
    alt: "Apple Music",
  },
  {
    href: "https://instagram.com/stackpackers",
    src: "/img/icons/instagram.svg",
    alt: "Instagram",
  },
  {
    href: "https://www.tiktok.com/@stackpackers",
    src: "/img/icons/tiktok.svg",
    alt: "TikTok",
  },
  {
    href: "https://facebook.com/stackpackers",
    src: "/img/icons/facebook.svg",
    alt: "Facebook",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="w-full p-1"
      style={{
        color: "var(--neutral-white)",
        fontFamily: "var(--font-body)",
      }}
    >
      <div className="w-[80%] max-w-screen-xl mb-10 mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">

        {/* COPYRIGHT */}

        <p className="text-sm sm:text-base md:text-lg font-normal mb-2 md:mb-0 text-left">
          &copy; Stackpackers {currentYear}
        </p>

        {/* SOCIAL ICONS */}

        <div className="flex flex-wrap gap-4 items-center">
          {socialLinks.map(({ href, src, alt }) => (
            <a
              key={alt}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={alt}
              className="group cursor-pointer transition-transform duration-300 hover:scale-110"
            >
              <span
                aria-hidden="true"
                className="block w-6 h-6 bg-[var(--neutral-white)] group-hover:bg-[var(--brand-yellow)] group-focus-visible:bg-[var(--brand-yellow)] transition-colors duration-300"
                style={{
                  maskImage: `url("${src}")`,
                  maskSize: "contain",
                  maskPosition: "center",
                  maskRepeat: "no-repeat",

                  WebkitMaskImage: `url("${src}")`,
                  WebkitMaskSize: "contain",
                  WebkitMaskPosition: "center",
                  WebkitMaskRepeat: "no-repeat",
                }}
              />
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
};

export default Footer;