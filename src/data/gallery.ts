import "server-only";
import fs from "node:fs";
import path from "node:path";

export type GalleryImage = {
  src: string;
  alt: string;
  photographer?: string;
};

/* ========================================
   PHOTOGRAPHER CREDITS
======================================== */

/* ========================================
   PHOTOGRAPHER CREDITS
======================================== */

const photographerCredits: {
  from: number;
  to: number;
  handle: string;
}[] = [
  {
    from: 1,
    to: 40,
    handle: "@larkz",
  },
  {
    from: 41,
    to: 60,
    handle: "@nicholasbexter_photography",
  },
  {
    from: 61,
    to: 61,
    handle: "@lyndalkaren.img",
  },
];

/* ========================================
   GALLERY DIRECTORY
======================================== */

const galleryDirectory = path.join(
  process.cwd(),
  "public",
  "img",
  "gallery"
);

const supportedExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
];

/* ========================================
   GALLERY IMAGES
======================================== */

export const galleryImages: GalleryImage[] =
  fs.existsSync(galleryDirectory)
    ? fs
        .readdirSync(galleryDirectory)
        .filter((filename) =>
          supportedExtensions.includes(
            path.extname(filename).toLowerCase()
          )
        )
        .sort((a, b) =>
          b.localeCompare(a, undefined, {
            numeric: true,
          })
        )
        .map((filename) => {
          const imageNumber = Number(
            path.parse(filename).name
          );

          const credit = photographerCredits.find(
            ({ from, to }) =>
              imageNumber >= from &&
              imageNumber <= to
          );

          return {
            src: `/img/gallery/${filename}`,
            alt: "Stackpackers DJ and rave photography",
            photographer: credit?.handle,
          };
        })
    : [];