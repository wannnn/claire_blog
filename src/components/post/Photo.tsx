import Image from "next/image";

interface PhotoProps {
  url: string;
  /** Loads right away; other photos wait until the reader gets near them. */
  priority?: boolean;
  className?: string;
}

/** A photo as wide as its place allows, never cropped. */
const Photo = ({ url, priority, className = "" }: PhotoProps) => (
  <Image
    src={url}
    alt=""
    width={800}
    height={600}
    priority={priority}
    fetchPriority={priority ? "high" : undefined}
    className={`block w-full h-auto ${className}`}
  />
);

export default Photo;
