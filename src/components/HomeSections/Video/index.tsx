export default function VideoSection({ videoPath }: { videoPath: string }) {
  return (
    <section className="w-full h-dvh relative z-30 snap">
      <video
        src={videoPath}
        autoPlay
        loop
        muted
        className="w-full h-full object-cover"
      />
    </section>
  );
}
