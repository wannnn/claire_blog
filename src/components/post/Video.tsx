/** Keeps its own shape; tall videos stay within the screen. */
const Video = ({ src }: { src: string }) => (
  <video
    src={src}
    controls
    preload="metadata"
    className="block mx-auto max-w-full max-h-[80vh]"
  />
);

export default Video;
