"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject, PointerEvent } from "react";

interface CarouselScrollbarProps {
  carouselRef: RefObject<HTMLDivElement | null>;
}

export default function CarouselScrollbar({
  carouselRef,
}: CarouselScrollbarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragOffset = useRef(0);
  const dragging = useRef(false);

  const [progress, setProgress] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(100);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const updateScrollbar = () => {
      const maxScroll =
        carousel.scrollWidth - carousel.clientWidth;

      setThumbWidth(
        Math.min(
          100,
          (carousel.clientWidth / carousel.scrollWidth) * 100
        )
      );

      setProgress(
        maxScroll > 0
          ? Math.max(0, Math.min(1, carousel.scrollLeft / maxScroll))
          : 0
      );
    };

    updateScrollbar();

    carousel.addEventListener("scroll", updateScrollbar, {
      passive: true,
    });

    const observer = new ResizeObserver(updateScrollbar);
    observer.observe(carousel);

    window.addEventListener("resize", updateScrollbar);

    return () => {
      carousel.removeEventListener("scroll", updateScrollbar);
      window.removeEventListener("resize", updateScrollbar);
      observer.disconnect();
    };
  }, [carouselRef]);

  const scrollToPosition = (clientX: number) => {
    const track = trackRef.current;
    const carousel = carouselRef.current;

    if (!track || !carousel) return;

    const rect = track.getBoundingClientRect();
    const thumbPixels = rect.width * (thumbWidth / 100);
    const availableWidth = rect.width - thumbPixels;

    if (availableWidth <= 0) return;

    const position = clientX - rect.left - dragOffset.current;

    const nextProgress = Math.max(
      0,
      Math.min(1, position / availableWidth)
    );

    carousel.scrollLeft =
      nextProgress *
      (carousel.scrollWidth - carousel.clientWidth);
  };

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    const track = trackRef.current;

    if (!track || thumbWidth >= 100) return;

    const rect = track.getBoundingClientRect();
    const thumbPixels = rect.width * (thumbWidth / 100);

    const thumbLeft =
      rect.left + progress * (rect.width - thumbPixels);

    const clickedThumb =
      event.clientX >= thumbLeft &&
      event.clientX <= thumbLeft + thumbPixels;

    dragOffset.current = clickedThumb
      ? event.clientX - thumbLeft
      : thumbPixels / 2;

    dragging.current = true;
    setIsDragging(true);

    event.currentTarget.setPointerCapture(event.pointerId);

    scrollToPosition(event.clientX);
  };

  const stopDragging = () => {
    dragging.current = false;
    setIsDragging(false);
  };

  if (thumbWidth >= 100) return null;

  return (
    <div
      ref={trackRef}
      className={`stackpackers-carousel-scrollbar ${
        isDragging ? "is-dragging" : ""
      }`}
      role="slider"
      aria-label="Scroll through raves"
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={(event) => {
        if (dragging.current) {
          scrollToPosition(event.clientX);
        }
      }}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onLostPointerCapture={stopDragging}
      onKeyDown={(event) => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        switch (event.key) {
          case "ArrowRight":
          case "ArrowUp":
            carousel.scrollLeft += 100;
            break;

          case "ArrowLeft":
          case "ArrowDown":
            carousel.scrollLeft -= 100;
            break;

          case "Home":
            carousel.scrollLeft = 0;
            break;

          case "End":
            carousel.scrollLeft = carousel.scrollWidth;
            break;

          default:
            return;
        }

        event.preventDefault();
      }}
    >
      <div className="stackpackers-scrollbar-track" />

      <div
        className="stackpackers-scrollbar-thumb"
        style={{
          width: `${thumbWidth}%`,
          left: `${progress * (100 - thumbWidth)}%`,
        }}
      />
    </div>
  );
}