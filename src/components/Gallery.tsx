"use client";

import {
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";

import type { GalleryImage } from "@/data/gallery";

import CarouselScrollbar from "./CarouselScrollbar";

import "../styles/Gallery.css";

type GalleryProps = {
  galleryImages: GalleryImage[];
};

const BATCH_SIZE = 10;
const PRELOAD_AHEAD = 3;

export default function Gallery({
  galleryImages = [],
}: GalleryProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [visibleCount, setVisibleCount] = useState(
    Math.min(BATCH_SIZE, galleryImages.length)
  );

  const [loadedImages, setLoadedImages] =
    useState<Set<string>>(new Set());

  const [failedImages, setFailedImages] =
    useState<Set<string>>(new Set());

  const hasMoreImages =
    visibleCount < galleryImages.length;

  /* ========================================
     START AT FIRST IMAGE
  ======================================== */

  useEffect(() => {
    carouselRef.current?.scrollTo({
      left: 0,
      behavior: "instant",
    });
  }, []);

  /* ========================================
     LOAD NEXT BATCH
  ======================================== */

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel || !hasMoreImages) return;

    const cards = carousel.querySelectorAll(
      ".stackpackers-gallery-card"
    );

    const triggerIndex = Math.max(
      0,
      visibleCount - PRELOAD_AHEAD - 1
    );

    let triggered = false;

    const loadNextBatch = () => {
      if (triggered) return;

      triggered = true;

      setVisibleCount((currentCount) =>
        Math.min(
          currentCount + BATCH_SIZE,
          galleryImages.length
        )
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) => entry.isIntersecting
          )
        ) {
          observer.disconnect();
          loadNextBatch();
        }
      },
      {
        root: carousel,
        rootMargin: "0px 150px 0px 0px",
        threshold: 0,
      }
    );

    Array.from(cards)
      .slice(triggerIndex)
      .forEach((card) => observer.observe(card));

    const checkEnd = () => {
      const remaining =
        carousel.scrollWidth -
        carousel.clientWidth -
        carousel.scrollLeft;

      if (remaining < 150) {
        loadNextBatch();
      }
    };

    carousel.addEventListener(
      "scroll",
      checkEnd,
      { passive: true }
    );

    return () => {
      observer.disconnect();

      carousel.removeEventListener(
        "scroll",
        checkEnd
      );
    };
  }, [
    visibleCount,
    galleryImages.length,
    hasMoreImages,
  ]);

  /* ========================================
     MARK IMAGES AS LOADED
  ======================================== */

  const markImageLoaded = useCallback(
    (src: string) => {
      setLoadedImages((previous) => {
        if (previous.has(src)) return previous;

        const updated = new Set(previous);
        updated.add(src);

        return updated;
      });
    },
    []
  );

  /* ========================================
     HANDLE FAILED IMAGES
  ======================================== */

  const markImageFailed = useCallback(
    (src: string) => {
      setFailedImages((previous) => {
        if (previous.has(src)) return previous;

        const updated = new Set(previous);
        updated.add(src);

        return updated;
      });
    },
    []
  );

  /* ========================================
     UPDATE SHARED SCROLLBAR
  ======================================== */

  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, [visibleCount, loadedImages, failedImages]);

  /* ========================================
     GALLERY
  ======================================== */

  return (
    <section
      id="gallery-section"
      className="stackpackers-gallery-section"
    >
      {/* HEADING */}

      <h2
        className="text-3xl md:text-4xl font-normal mt-16 mb-4 text-center"
        style={{
          color: "var(--brand-yellow)",
          fontFamily: "var(--font-heading)",
          letterSpacing: "0.025em",
        }}
      >
        PICS
      </h2>

      {galleryImages.length > 0 && (
        <>
          {/* IMAGE CAROUSEL */}

          <div
            id="stackpackers-gallery-carousel"
            className="stackpackers-gallery-carousel stackpackers-carousel"
            ref={carouselRef}
            dir="ltr"
          >
            {galleryImages
              .slice(0, visibleCount)
              .map((image, index) => {
                const isLoaded =
                  loadedImages.has(image.src);

                const hasFailed =
                  failedImages.has(image.src);

                return (
                  <article
                    className="stackpackers-gallery-card"
                    key={image.src}
                  >
                    <div
                      className={`stackpackers-gallery-image-wrap ${
                        isLoaded
                          ? "is-loaded"
                          : "is-loading"
                      }`}
                    >
                      <img
                        ref={(element) => {
                          if (
                            element?.complete &&
                            element.naturalWidth > 0
                          ) {
                            markImageLoaded(image.src);
                          }
                        }}
                        src={image.src}
                        alt={image.alt}
                        className="stackpackers-gallery-image"
                        loading="eager"
                        decoding="async"
                        fetchPriority={
                          index < 2
                            ? "high"
                            : "auto"
                        }
                        onLoad={() =>
                          markImageLoaded(image.src)
                        }
                        onError={() =>
                          markImageFailed(image.src)
                        }
                      />

                      {/* LOADING PLACEHOLDER */}

                      {!isLoaded && !hasFailed && (
                        <div
                          className="stackpackers-gallery-loading"
                          aria-hidden="true"
                        >
                          <span />
                        </div>
                      )}

                      {/* FAILED IMAGE */}

                      {hasFailed && (
                        <div className="stackpackers-gallery-loading">
                          IMAGE UNAVAILABLE
                        </div>
                      )}

                      {/* PHOTOGRAPHER CREDIT */}

                      {isLoaded &&
                        image.photographer && (
                          <a
                            className="stackpackers-gallery-credit"
                            href={`https://www.instagram.com/${image.photographer.replace(
                              /^@/,
                              ""
                            )}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Photography by ${image.photographer} on Instagram`}
                          >
                            {image.photographer}
                          </a>
                        )}
                    </div>
                  </article>
                );
              })}
          </div>

          {/* SHARED DRAGGABLE SCROLLBAR */}

          <CarouselScrollbar
            carouselRef={carouselRef}
          />
        </>
      )}
    </section>
  );
}