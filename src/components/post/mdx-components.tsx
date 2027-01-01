import type { ComponentProps } from "react";
import type { MDXComponents } from "next-mdx-remote-client/csr";
import ImageTextRow from "@root/components/typography/ImageTextRow";
import MyDate from "@root/components/typography/MyDate";
import MyImage from "@root/components/typography/MyImage";
import Paragraph from "@root/components/typography/Paragraph";
import Preface from "@root/components/typography/Preface";
import Section from "@root/components/typography/Section";
import SubTitle from "@root/components/typography/SubTitle";
import { CLOUDINARY_BASE } from "@root/constants/cloudinary";

/** Articles name photos by their Cloudinary path, e.g. `v1745/IMG_1.jpg`. */
const photoUrl = (src: string) => `${CLOUDINARY_BASE}/${src}`;

/** What each piece of Markdown in an article is drawn with. */
export const mdxComponents: MDXComponents = {
  // Added around each part of the article by remark-post-layout.
  Section,
  // text
  p: ({ children }) => <Paragraph>{children}</Paragraph>,
  // > quote
  blockquote: ({ children }) => <Preface>{children}</Preface>,
  // ## heading
  h2: ({ children }) => <SubTitle title={children} />,
  // ### date
  h3: ({ children }) => <MyDate date={children} />,
  // ![](photo)
  img: ({ src }) => (
    <MyImage image={{ url: photoUrl(String(src)) }} />
  ),
  ImageTextRow: ({ imageUrl, ...rest }: ComponentProps<typeof ImageTextRow>) => (
    <ImageTextRow imageUrl={photoUrl(imageUrl)} {...rest} />
  ),
};
