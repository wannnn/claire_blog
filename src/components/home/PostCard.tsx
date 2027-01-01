import Image from "next/image";
import Link from "next/link";
import { croppedPhoto } from "@root/lib/cloudinary";
import type { PostMetadata } from "@root/types/post";

/** Fills its grid row, so cards side by side are as tall as the longest one. */
const PostCard = ({ post }: { post: PostMetadata }) => (
  <Link
    href={`/${post.country}/${post.id}`}
    className="flex flex-col h-full overflow-hidden rounded-md bg-card shadow-card hover:shadow-card-hover transition-shadow duration-300"
  >
    <Image
      src={croppedPhoto(post.thumbnailUrl, 840, 560)}
      alt=""
      width={840}
      height={560}
      className="w-full aspect-[3/2] object-cover"
    />
    <div className="px-6 pt-5 pb-7">
      <time
        dateTime={post.createdAt}
        className="block text-xs tracking-[0.12em] text-muted tabular-nums"
      >
        {post.createdAt.replaceAll("-", ".")}
      </time>
      <h2 className="mt-2 font-serif font-semibold text-lg leading-[1.55]">
        {post.title}
      </h2>
      <p className="mt-2 text-sm leading-[1.95] text-muted">
        {post.description}
      </p>
    </div>
  </Link>
);

export default PostCard;
