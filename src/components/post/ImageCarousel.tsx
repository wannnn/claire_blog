import { useEffect, useState } from "react";
import Caption from "@root/components/post/Caption";
import Photo from "@root/components/post/Photo";

interface ImageCarouselProps {
  images: { url: string; caption?: string }[];
  /** Milliseconds each photo stays. */
  interval?: number;
}

const ArrowButton = ({
  label,
  path,
  onClick,
}: {
  label: string;
  path: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className="shrink-0 p-2 cursor-pointer text-muted hover:text-link transition-colors"
  >
    <svg width="12" height="22" fill="none" stroke="currentColor" aria-hidden>
      <path d={path} />
    </svg>
  </button>
);

const MOVE =
  "transition-[translate,scale,opacity] duration-700 ease-in-out motion-reduce:transition-none";

/**
 * Where a photo sits, by how many places it is from the current one. Phones
 * show one photo at a time; wider screens also show a small one on each side.
 */
function placeClass(offset: number): string {
  if (offset === 0) return "z-10";
  if (offset === -1)
    return "opacity-0 -translate-x-[calc(100%+20px)] sm:opacity-40 sm:scale-[0.435] sm:-translate-x-[calc(71.7%+20px)]";
  if (offset === 1)
    return "opacity-0 translate-x-[calc(100%+20px)] sm:opacity-40 sm:scale-[0.435] sm:translate-x-[calc(71.7%+20px)]";
  return offset < 0
    ? "opacity-0 scale-[0.3] -translate-x-[120%]"
    : "opacity-0 scale-[0.3] translate-x-[120%]";
}

/** Slides on by itself, and round from the last photo to the first. */
const ImageCarousel = ({ images, interval = 4000 }: ImageCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const total = images.length;
  const next = (current + 1) % total;

  // Starts over on every change, so a photo picked by hand gets its full time.
  useEffect(() => {
    const timer = setTimeout(() => setCurrent(next), interval);
    return () => clearTimeout(timer);
  }, [next, interval]);

  /** Places away from the current photo, going the shorter way round. */
  const offsetOf = (index: number) => {
    const ahead = (index - current + total) % total;
    return ahead > total / 2 ? ahead - total : ahead;
  };

  return (
    <figure aria-label="照片輪播" aria-roledescription="carousel">
      <div className="flex items-center gap-2 sm:gap-6">
        <ArrowButton
          label="上一張"
          path="M11 1L1 11l10 10"
          onClick={() => setCurrent((current - 1 + total) % total)}
        />
        {/* Every photo and caption shares one grid cell and moves from there. */}
        <div className="flex-1 grid items-center justify-items-center overflow-hidden">
          {images.map(({ url }, index) => (
            <div
              key={index}
              aria-hidden={index !== current}
              className={`[grid-area:1/1] w-full sm:w-[calc((100%-40px)*0.535)] ${MOVE} ${placeClass(offsetOf(index))}`}
            >
              <Photo url={url} />
            </div>
          ))}
        </div>
        <ArrowButton
          label="下一張"
          path="M1 1l10 10L1 21"
          onClick={() => setCurrent(next)}
        />
      </div>
      {images.some(({ caption }) => caption) && (
        <Caption>
          <span className="grid">
            {images.map(({ caption }, index) => (
              <span
                key={index}
                aria-hidden={index !== current}
                className={`[grid-area:1/1] ${MOVE} ${index === current ? "" : "opacity-0"}`}
              >
                {caption}
              </span>
            ))}
          </span>
        </Caption>
      )}
    </figure>
  );
};

export default ImageCarousel;
