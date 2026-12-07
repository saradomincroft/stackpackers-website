
"use client";

import { useEffect, useRef, useState } from "react";

const Info = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const handleScroll = () => {
      if (window.scrollY < 100) {
        setInView(false);
      }
    };

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="info-section"
      ref={sectionRef}
      className="w-full flex flex-col items-center justify-center"
      style={{
        color: "var(--neutral-white)",
        fontFamily: "var(--font-body)",
      }}
    >
      <h2 className="sr-only">Info</h2>

   
      {/* PRESS IMAGE */}

      <div
        className={`relative transition-all duration-1000 ease-in-out transform ${
          inView
            ? "opacity-100 translate-y-2"
            : "opacity-0 translate-y-8"
        } w-[80%] aspect-[21/9] mt-6`}
        style={{
          transitionDelay: inView ? "0.4s" : "0s",
        }}
      >
        <img
          src="/img/profile-banner.jpg"
          alt="Stackpackers Duo"
          className="w-full h-full object-cover"
        />

        {/* PHOTO CREDIT */}

        <a
          href="https://www.instagram.com/nicholasbexter_photography"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2 right-2 text-xs px-2 py-1 rounded transition-colors duration-300 hover:text-[var(--brand-yellow)]"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--deep-black) 70%, transparent)",
          }}
        >
          Photo Credits: @nicholasbexter_photography
        </a>
      </div>

      {/* BIO TEXT */}

      <div
        className={`transition-all duration-1000 ease-in-out transform mt-6 ${
          inView
            ? "opacity-100 translate-y-2"
            : "opacity-0 translate-y-8"
        } w-[80%] text-left`}
        style={{
          transitionDelay: inView ? "0.6s" : "0s",
          color: "var(--neutral-white)",
        }}
      >
        <div
          className="p-6"
          style={{
            backgroundColor: "var(--midnight-blue)",
          }}
        >
          <p className="pb-4 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            Stackpackers are a storm in full force, sharing a
            chemistry that&apos;s electric, unpredictable, and experimental.
            With drum &amp; bass at the heart of their sound, UK born duo
            have made their mark with power-packed sets that keep
            the dance floor charged. However, it&apos;s not all thunder and
            lightning, they know exactly when to bring it down with moody and dark sounds.
          </p>

          <p className="pb-4 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            You can also catch them playing liquid, dubstep, UKG and psytrance sets,
            proving they&apos;re as versatile as they are energetic.
            The pair bring their signature energy to all performances.
          </p>

          <p className="text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            In the production space, Stackpackers have been gaining traction
            with their releases going off in the rave.
            Their tracks have found a home with those who seek unfiltered chaos, and a fresh take
            on the underground sound.
            They recently launched{" "}
            <a
              href="https://electropolisrecords.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[var(--brand-yellow)] hover:text-[var(--brand-teal)] transition-colors duration-300"
            >
              Electropolis Records
            </a>
            , a platform showcasing the vibrant and gritty sounds of the modern world.
          </p>
        </div>
      </div>

      {/* DJ IMAGE 1 */}

      <div
        className={`relative transition-all duration-1000 ease-in-out transform ${
          inView
            ? "opacity-100 translate-y-2"
            : "opacity-0 translate-y-8"
        } w-[80%] mt-6`}
        style={{
          transitionDelay: inView ? "1s" : "0s",
        }}
      >
        <img
          src="/img/stackpackers-dj-1.jpg"
          alt="Stackpackers DJ Photo - Taken by Nicholas Bexter Photography"
          className="w-full h-full object-cover"
        />

        <a
          href="https://www.instagram.com/nicholasbexter_photography"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2 right-2 text-xs px-2 py-1 rounded transition-colors duration-300 hover:text-[var(--brand-yellow)]"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--deep-black) 70%, transparent)",
          }}
        >
          Photo Credits: @nicholasbexter_photography
        </a>
      </div>

    </section>
  );
};

export default Info;
