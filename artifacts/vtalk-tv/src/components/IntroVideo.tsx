import { useState, useEffect, useRef } from "react";

interface IntroVideoProps {
  onFinish: () => void;
}

export default function IntroVideo({ onFinish }: IntroVideoProps) {
  const [fading, setFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setFading(true);
      const timer = setTimeout(() => {
        onFinish();
      }, 800);
      return () => clearTimeout(timer);
    };

    video.addEventListener("ended", handleEnded);
    video.play().catch(() => {
      onFinish();
    });

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, [onFinish]);

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
      style={{
        opacity: fading ? 0 : 1,
        transition: "opacity 800ms ease-in-out",
        pointerEvents: fading ? "none" : "all",
      }}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src="/intro.mp4"
        muted
        playsInline
        preload="auto"
        data-testid="intro-video"
      />
    </div>
  );
}
