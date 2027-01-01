interface PostDateProps {
  /** YYYY-MM-DD */
  date: string;
  className?: string;
}

const PostDate = ({ date, className = "" }: PostDateProps) => (
  <time
    dateTime={date}
    className={`block tracking-[0.12em] text-muted tabular-nums ${className}`}
  >
    {date.replaceAll("-", ".")}
  </time>
);

export default PostDate;
