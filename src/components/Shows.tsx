"use client";

import { useRef } from "react";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import CarouselScrollbar from "./CarouselScrollbar";

dayjs.extend(isSameOrAfter);

const shows = [
{
    title: "Nocturne and Bassed In Present Skepsis at Sub Club, Melbourne Australia",
    href: "https://skepsis-melbourne-march-2027.eventbrite.com.au",
    imgSrc: "/img/shows-artwork/nocturne_bassed_in_skepsis_melbourne_march_2027.jpg",
    date: "2027-03-26",
  },
  {
    title: "Nocturne Presents DNB Boat Party at the Carol Dee, Melbourne Australia",
    href: "https://ship-wrecked-dnb-boat-rave.eventbrite.com.au",
    imgSrc: "/img/shows-artwork/nocturne_dnb_boat_party_december_2026_docklands_melbourne.jpg",
    date: "2026-12-12",
  },
  {
    title: "Nocturne Presents HARD DNB at Bad Decisions, Melbourne Australia",
    href: "https://nocturne-hard-dnb-13-nov-26.eventbrite.com.au",
    imgSrc: "/img/shows-artwork/nocturne_hard_dnb_november_2026.jpg",
    date: "2026-11-13",
  },
  {
    title: "3AM Crew Halloween Warehouse Rave, Melbourne Australia",
    href: "https://events.humanitix.com/3am-the-devil-made-me-do-it-underground-halloween-rave/tickets?discountcode=STACKPACKERS-3AM",
    imgSrc: "/img/shows-artwork/3am_devil_made_me_do_it_halloween_rave_melbourne_2026.jpg",
    date: "2026-10-31",
  },
  {
    title: "Delight Game in the Groove at Aki Bar, Melbourne Australia",
    href: "https://www.instagram.com/gameinthegroove/reel/DdAfPhyNaOU/",
    imgSrc: "/img/shows-artwork/game_in_the_groove_delight_2026.jpg",
    date: "2026-10-10",
  },
  {
    title: "Logika Presents Proper DnB Stackpackers Headliner at QQQ, Melbourne Australia",
    href: "https://ra.co/events/2491995",
    imgSrc: "/img/shows-artwork/logika_proper_dnb_stackpackers_september_2026.jpg",
    date: "2026-09-04",
  },
  {
    title: "Delight Records Game in the Groove at Section 8, Melbourne Australia",
    href: "https://www.facebook.com/events/1517947633401023",
    imgSrc: "/img/shows-artwork/delight_game_in_the_groove_12_july_2026.jpg",
    date: "2026-07-12",
  },
  {
    title: "Eat The Beat Saturdays at il Mercato Central, Melbourne Australia",
    href: "https://www.eventbrite.com.au/e/eat-the-beat-saturdays-july-11-tickets-1991516959837?discount=LUSHSOUNDS",
    imgSrc: "/img/shows-artwork/eat_the_beat_11_july_2026.jpg",
    date: "2026-07-11",
  },
  {
    title: "Inhibit and Nocturne Present Skepsis at Sub Club, Melbourne Australia",
    href: "https://megatix.com.au/events/skepsis-uk-melbourne",
    imgSrc: "/img/shows-artwork/skepsis_nocturne_subclub_may_2026.jpg",
    date: "2026-05-22",
  },
  {
    title: "Archies Creek Day Doof, Archies Creek VIC Australia",
    href: "https://www.eventbrite.com.au/e/archies-creek-day-doof-tickets-1976420269229",
    imgSrc: "/img/shows-artwork/archies_creek_day_doof_february_2026.jpg",
    date: "2026-02-14",
  },
  {
    title: "Blackout Frequency Truck Pop Up Rave, Melbourne Australia",
    href: "https://events.humanitix.com/blackout-frequency-truck-rave",
    imgSrc: "/img/shows-artwork/blackoutfrequency_truck_rave_february_2026.jpg",
    date: "2026-02-07",
  },
  {
    title: "The D.O.T After Dark (Official After Party) at Kindred Bandroom, Melbourne Australia",
    href: "https://dotafterdark2026.eventbrite.com.au",
    imgSrc: "/img/shows-artwork/dotafterdark_january_2026.jpg",
    date: "2026-01-03",
  },
  {
    title: "Blackout Frequency Presents: Dead Serpent - Boxing Day Warehouse Rave (Secret location announced on the night), Melbourne Australia",
    href: "https://events.humanitix.com/dead-serpent",
    imgSrc: "/img/shows-artwork/deadserpent_december_2025.jpg",
    date: "2025-12-26",
  },
  {
    title: "Pitch Control Presents Wilkinson, Rova, and Sammythesinner at 170 Russell, Melbourne Australia",
    href: "https://moshtix.com.au/v2/event/wilkinson/184336",
    imgSrc: "/img/shows-artwork/wilkinson_november_2025.jpg",
    date: "2025-11-21",
  },
  {
    title: "Nocturne Presents Electropolis: Halloween Edition at QQQ, Melbourne Australia",
    href: "https://ra.co/events/2243135",
    imgSrc: "/img/shows-artwork/electropolis_halloween_edition_october_2025.jpg",
    date: "2025-10-31",
  },
  {
    title: "House of Sin at Top Yard Rooftop, Melbourne Australia",
    href: "https://megatix.com.au/events/house-of-sin-melbourne",
    imgSrc: "/img/shows-artwork/house_of_sin_october_2025.jpg",
    date: "2025-10-11",
  },
  {
    title: "Plasma Lab Presents SWRVE featuring EN:VY, Melbourne Australia",
    href: "https://ra.co/events/2245209",
    imgSrc: "/img/shows-artwork/plasmalab-envy.jpg",
    date: "2025-09-25",
  },
  {
    title: "Delight Liquid Edition at Section 8, Melbourne Australia",
    href: "https://www.facebook.com/events/627721530371012",
    imgSrc: "/img/shows-artwork/delight_liquid_edition_september_2025.jpg",
    date: "2025-09-07",
  },
  {
    title: "Nocturne Presents Electropolis: Liquid and Dark Drum and Bass Edition at QQQ, Melbourne Australia",
    href: "https://ra.co/events/2190164",
    imgSrc: "/img/shows-artwork/nocturneelectropolis.jpg",
    date: "2025-07-18",
  },
  {
    title: "Twisted Audio and Inhibit Present A.M.C. & Phantom, Koven, Skantia, Circadian at 170 Russell, Melbourne Australia",
    href: "https://moshtix.com.au/v2/event/a-m-c-phantom-koven-skantia-circadian/178936",
    imgSrc: "/img/shows-artwork/amc.jpg",
    date: "2025-06-08",
  },
  {
    title: "Blackout Frequency Warehouse Rave Volume 1, Melbourne Australia",
    href: "https://www.instagram.com/blackoutfrequency/",
    imgSrc: "/img/shows-artwork/blackoutwarehouse.jpeg",
    date: "2025-05-24",
  },
  {
    title: "Inhibit and Nocturne Present Basstripper at Sub Club, Melbourne Australia",
    href: "https://megatix.com.au/events/basstripper-melbourne",
    imgSrc: "/img/shows-artwork/basstripper.jpg",
    date: "2025-05-23",
  },
  {
    title: "Pitch Control and Twisted Audio Present SOTA and Crossy at Max Watts, Melbourne Australia",
    href: "",
    imgSrc: "/img/shows-artwork/sota_november_2024.jpg",
    date: "2024-11-09",
  },
  {
    title: "Pitch Control and Twisted Audio Present Touch Bass 2024 at Melbourne Pavillion, Melbourne Australia",
    href: "",
    imgSrc: "/img/shows-artwork/touchbass.jpg",
    date: "2024-03-29",
  },
  {
    title: "Twisted Audio and Higher Ground present Bou and Basstripper at Max Watts, Melbourne Australia",
    href: "",
    imgSrc: "/img/shows-artwork/boubasstripper.jpg",
    date: "2023-11-06",
  },
];

export default function Shows() {
  const upcomingScrollRef = useRef<HTMLDivElement>(null);
  const pastScrollRef = useRef<HTMLDivElement>(null);

  const today = dayjs();

  const upcoming = shows
    .filter((show) =>
      dayjs(show.date).isSameOrAfter(today, "day")
    )
    .sort((a, b) =>
      dayjs(a.date).diff(dayjs(b.date))
    );

  const past = shows
    .filter((show) =>
      dayjs(show.date).isBefore(today, "day")
    )
    .sort((a, b) =>
      dayjs(b.date).diff(dayjs(a.date))
    );

  const artworkClassName =
    "flex-shrink-0 basis-[calc((100%-1rem)/2)] md:basis-[calc((100%-2rem)/3)] rounded-none shadow-lg overflow-hidden";

  return (
    <div
      id="shows-section"
      className="py-6 mx-auto"
      style={{
        minWidth: "320px",
        color: "var(--neutral-white)",
        fontFamily: "var(--font-body)",
      }}
    >
      <h2 className="sr-only">Raves</h2>

      {/* ==============================
          UPCOMING RAVES
      ============================== */}

      {upcoming.length > 0 && (
        <>
          <h3
            className="text-3xl md:text-4xl font-normal mb-4 text-center"
            style={{
              color: "var(--brand-yellow)",
              fontFamily: "var(--font-heading)",
              letterSpacing: "0.025em",
            }}
          >
            UPCOMING RAVES
          </h3>

          <div className="relative flex items-center justify-center w-full">

            {/* UPCOMING SCROLL CONTAINER */}

            <div
              ref={upcomingScrollRef}
              className="flex overflow-x-auto touch-auto gap-4 w-[80%] stackpackers-carousel"
            >
              {upcoming.map((show) => (
                <a
                  key={show.imgSrc}
                  href={show.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${artworkClassName} cursor-pointer`}
                  aria-label={`Upcoming show: ${show.title}`}
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden">
                    <img
                      src={show.imgSrc}
                      alt={show.title}
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* UPCOMING CUSTOM SCROLLBAR */}

          <CarouselScrollbar
            carouselRef={upcomingScrollRef}
          />
        </>
      )}

      {/* ==============================
          PAST RAVES
      ============================== */}

      {past.length > 0 && (
        <>
          <h3
            className="text-3xl md:text-4xl font-normal mb-4 mt-8 text-center"
            style={{
              color: "var(--brand-yellow)",
              fontFamily: "var(--font-heading)",
              letterSpacing: "0.025em",
            }}
          >
            PAST RAVES
          </h3>

          <div className="relative flex items-center justify-center w-full">

            {/* PAST SCROLL CONTAINER */}

            <div
              ref={pastScrollRef}
              className="flex overflow-x-auto touch-auto gap-4 w-[80%] stackpackers-carousel"
            >
              {past.map((show) => (
                <div
                  key={show.imgSrc}
                  className={`${artworkClassName} cursor-default`}
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden">
                    <img
                      src={show.imgSrc}
                      alt={show.title}
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PAST CUSTOM SCROLLBAR */}

          <CarouselScrollbar
            carouselRef={pastScrollRef}
          />
        </>
      )}
    </div>
  );
}