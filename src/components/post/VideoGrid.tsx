import Video from "@root/components/post/Video";

const VideoGrid = ({ videos }: { videos: { src: string }[] }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
    {videos.map(({ src }) => (
      <Video key={src} src={src} />
    ))}
  </div>
);

export default VideoGrid;
