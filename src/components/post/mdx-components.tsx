import type { MDXComponents } from "next-mdx-remote-client/csr";
import ImageCarousel from "@root/components/post/ImageCarousel";
import ImageGallery from "@root/components/post/ImageGallery";
import MediaTextRow from "@root/components/post/MediaTextRow";
import Photo from "@root/components/post/Photo";
import Section from "@root/components/post/Section";
import Video from "@root/components/post/Video";
import VideoGrid from "@root/components/post/VideoGrid";
import {
  CLOUDINARY_BASE,
  CLOUDINARY_VIDEO_BASE,
} from "@root/constants/cloudinary";

/** Articles name photos and videos by their Cloudinary path, e.g. `v1745/IMG_1.jpg`. */
const photoUrl = (src: string) => `${CLOUDINARY_BASE}/${src}`;
const videoUrl = (src: string) => `${CLOUDINARY_VIDEO_BASE}/${src}`;

/** remark-post-layout passes the photos or videos inside a group as JSON. */
interface GroupProps {
  items: string;
  itemsPerRow?: string;
}
type GroupItem = { src: string; caption?: string };

const photos = (items: string) =>
  (JSON.parse(items) as GroupItem[]).map(({ src, caption }) => ({
    url: photoUrl(src),
    caption,
  }));
const videos = (items: string) =>
  (JSON.parse(items) as GroupItem[]).map(({ src }) => ({ src: videoUrl(src) }));

/** What each piece of Markdown in an article is drawn with. */
export const mdxComponents: MDXComponents = {
  // Added around each part of the article by remark-post-layout.
  Section,
  // Text with a list inside, which a <p> can't hold.
  Paragraph: ({ children }) => <div>{children}</div>,
  // > quote
  blockquote: ({ children }) => (
    <blockquote className="my-10 border-l border-mist pl-7 py-1 font-serif text-base leading-[2.1] tracking-[0.04em] text-link">
      {children}
    </blockquote>
  ),
  // # title of a new part
  h1: ({ children }) => (
    <h2 className="font-serif font-semibold text-2xl sm:text-[28px] leading-[1.6] tracking-normal">
      {children}
    </h2>
  ),
  // ## heading (a date right under it sits closer)
  h2: ({ children }) => (
    <h2 className="has-[+h3]:mb-2 font-serif font-semibold text-xl sm:text-[22px] leading-[1.6] tracking-normal">
      {children}
    </h2>
  ),
  // ### date
  h3: ({ children }) => (
    <h3 className="text-[13px] leading-[1.6] tracking-[0.12em] text-muted">
      {children}
    </h3>
  ),
  // [text](link)
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link underline decoration-mist decoration-1 underline-offset-[7px] wrap-anywhere hover:decoration-link transition-colors"
    >
      {children}
    </a>
  ),
  // | table |  (a row starting with **bold** is a group heading)
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="w-full border-b border-hairline text-[15px] leading-[1.9]">
        {children}
      </table>
    </div>
  ),
  tr: ({ children }) => (
    <tr className="border-t border-hairline [thead_&]:border-t-0 has-[strong]:border-t-0">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="w-1/2 pb-3 pr-6 border-b border-mist text-left text-[13px] font-normal tracking-[0.08em] text-muted">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="py-3 pr-6 align-top has-[strong]:pt-7 has-[strong]:text-link [&_strong]:font-medium">
      {children}
    </td>
  ),
  // ![](photo)
  img: ({ src, fetchPriority }) => (
    <Photo url={photoUrl(String(src))} priority={fetchPriority === "high"} />
  ),
  ImageTextRow: ({ imageUrl, text }: { imageUrl: string; text: string }) => (
    <MediaTextRow media={<Photo url={photoUrl(imageUrl)} />} text={text} />
  ),
  VideoTextRow: ({ videoSrc, text }: { videoSrc: string; text: string }) => (
    <MediaTextRow media={<Video src={videoUrl(videoSrc)} />} text={text} />
  ),
  ImageGallery: ({ items, itemsPerRow }: GroupProps) => (
    <ImageGallery
      images={photos(items)}
      itemsPerRow={itemsPerRow ? Number(itemsPerRow) : undefined}
    />
  ),
  ImageCarousel: ({ items }: GroupProps) => (
    <ImageCarousel images={photos(items)} />
  ),
  Video: ({ src }: { src: string }) => <Video src={videoUrl(src)} />,
  VideoGrid: ({ items }: GroupProps) => <VideoGrid videos={videos(items)} />,
};
