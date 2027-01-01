import type { ComponentProps } from "react";
import type { MDXComponents } from "next-mdx-remote-client/csr";
import ImageCarousel from "@root/components/typography/ImageCarousel";
import ImageGallery from "@root/components/typography/ImageGallery";
import ImageTextRow from "@root/components/typography/ImageTextRow";
import MyDate from "@root/components/typography/MyDate";
import MyImage from "@root/components/typography/MyImage";
import Paragraph from "@root/components/typography/Paragraph";
import Preface from "@root/components/typography/Preface";
import Section from "@root/components/typography/Section";
import SubTitle from "@root/components/typography/SubTitle";
import Title from "@root/components/typography/Title";
import Video from "@root/components/typography/Video";
import VideoGrid from "@root/components/typography/VideoGrid";
import VideoTextRow from "@root/components/typography/VideoTextRow";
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
  // text
  p: ({ children }) => <Paragraph>{children}</Paragraph>,
  Paragraph,
  // > quote
  blockquote: ({ children }) => <Preface>{children}</Preface>,
  // # title of a new part
  h1: ({ children }) => <Title title={children} />,
  // ## heading
  h2: ({ children }) => <SubTitle title={children} />,
  // ### date
  h3: ({ children }) => <MyDate date={children} />,
  // [text](link)
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      {children}
    </a>
  ),
  // | table |  (a row starting with **bold** is a group heading)
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">{children}</table>
    </div>
  ),
  tr: ({ children }) => <tr className="[thead_&]:bg-gray-100">{children}</tr>,
  th: ({ children }) => (
    <th className="border border-gray-300 px-4 py-2 text-left font-bold w-1/2 text-gray-800">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-gray-300 px-4 py-2 text-gray-800 has-[strong]:bg-teal-50">
      {children}
    </td>
  ),
  // ![](photo)
  img: ({ src }) => <MyImage image={{ url: photoUrl(String(src)) }} />,
  ImageTextRow: ({ imageUrl, ...rest }: ComponentProps<typeof ImageTextRow>) => (
    <ImageTextRow imageUrl={photoUrl(imageUrl)} {...rest} />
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
  Video: ({ src }: ComponentProps<typeof Video>) => (
    <Video src={videoUrl(src)} />
  ),
  VideoGrid: ({ items }: GroupProps) => <VideoGrid videos={videos(items)} />,
  VideoTextRow: ({ videoSrc, ...rest }: ComponentProps<typeof VideoTextRow>) => (
    <VideoTextRow videoSrc={videoUrl(videoSrc)} {...rest} />
  ),
};
