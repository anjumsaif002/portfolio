"use client";
/*
  Lightbox = a photo viewer that opens ON the page (not in a new tab).
  - Click a photo to open it large
  - Close with the ✕ button, the Esc key, or by clicking outside the photo
  - Move between photos with the arrow buttons or ← → keys
*/
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Close } from "./icons";

export type LightboxImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

// Lets any photo inside the provider say "open me"
const OpenContext = createContext<(index: number) => void>(() => {});

export function LightboxProvider({ photos, children }: { photos: LightboxImage[]; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: number) => setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  );

  // Keyboard controls + stop the page behind from scrolling while open
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, close, step]);

  const photo = index === null ? null : photos[index];

  return (
    <OpenContext.Provider value={setIndex}>
      {children}

      <AnimatePresence>
        {photo && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={photo.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-10"
          >
            {/* Top bar: counter + close */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 text-white sm:p-6">
              <span className="text-sm opacity-70">
                {index! + 1} / {photos.length}
              </span>
              <button
                onClick={close}
                aria-label="Close photo"
                className="grid h-11 w-11 place-items-center border border-white/30 bg-white/10 transition hover:bg-white hover:text-black"
              >
                <Close width={20} height={20} />
              </button>
            </div>

            {/* The photo (clicking it does NOT close the viewer) */}
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-full flex-col items-center"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="90vw"
                className="h-auto max-h-[78vh] w-auto max-w-[90vw] object-contain shadow-2xl"
                priority
              />
              <figcaption className="mt-4 text-center text-sm text-white/85">{photo.caption}</figcaption>
            </motion.figure>

            {/* Previous / next */}
            {photos.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-black sm:left-6"
                >
                  <ArrowUpRight width={20} height={20} className="-rotate-[135deg]" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-black sm:right-6"
                >
                  <ArrowUpRight width={20} height={20} className="rotate-45" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </OpenContext.Provider>
  );
}

/* A thumbnail that opens the lightbox at its own index when clicked */
export function LightboxPhoto({
  index,
  photo,
  className = "",
  sizes,
  fit = "cover",
}: {
  index: number;
  photo: LightboxImage;
  className?: string;
  sizes: string;
  fit?: "cover" | "contain";
}) {
  const open = useContext(OpenContext);
  return (
    <button
      type="button"
      onClick={() => open(index)}
      aria-label={`View photo: ${photo.caption}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden border border-line ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className={`${fit === "contain" ? "object-contain p-3" : "object-cover"} transition duration-700 group-hover:scale-[1.04]`}
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-left text-sm text-white opacity-0 transition duration-500 group-hover:opacity-100">
        {photo.caption}
      </span>
    </button>
  );
}

/* A small text button that opens the viewer at a given picture */
export function LightboxTrigger({
  index,
  label,
  children,
  className = "",
}: {
  index: number;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const open = useContext(OpenContext);
  return (
    <button type="button" onClick={() => open(index)} aria-label={label} className={className}>
      {children}
    </button>
  );
}
