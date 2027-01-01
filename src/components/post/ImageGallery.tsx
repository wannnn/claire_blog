import Caption from "@root/components/post/Caption";
import Photo from "@root/components/post/Photo";

interface ImageGalleryProps {
  images: { url: string; caption?: string }[];
  itemsPerRow?: number;
}

const COLUMNS: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

/** Photos side by side; one under another on phones. */
const ImageGallery = ({ images, itemsPerRow = 2 }: ImageGalleryProps) => (
  <div
    className={`grid grid-cols-1 ${COLUMNS[itemsPerRow] ?? COLUMNS[2]} gap-6 items-start`}
  >
    {images.map(({ url, caption }, index) => (
      <figure key={index}>
        <Photo url={url} />
        {caption && <Caption>{caption}</Caption>}
      </figure>
    ))}
  </div>
);

export default ImageGallery;
