import type { ReactNode } from "react";

interface MediaTextRowProps {
  media: ReactNode;
  /** May contain HTML. */
  text: string;
}

/** A photo or video with text on its right; text goes underneath on phones. */
const MediaTextRow = ({ media, text }: MediaTextRowProps) => (
  <div className="grid grid-cols-1 sm:grid-cols-[2fr_3fr] gap-6 sm:gap-11 items-center">
    {media}
    <div dangerouslySetInnerHTML={{ __html: text }} />
  </div>
);

export default MediaTextRow;
