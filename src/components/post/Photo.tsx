import Image from "next/image";

/** A photo as wide as its place allows, never cropped. */
const Photo = ({ url, className = "" }: { url: string; className?: string }) => (
  <Image
    src={url}
    alt=""
    width={800}
    height={600}
    className={`block w-full h-auto ${className}`}
  />
);

export default Photo;
