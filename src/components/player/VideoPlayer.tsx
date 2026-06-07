import { useEffect, useRef } from "react";
import Hls from "hls.js";
import type { Channel } from "@/types";

interface VideoPlayerProps {
  channel: Channel;
  onError?: (msg: string) => void;
}

export default function VideoPlayer({ channel, onError }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    let hls: Hls | null = null;

    if (channel.streamUrl.endsWith(".m3u8") && Hls.isSupported()) {
      hls = new Hls();

      hls.loadSource(channel.streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });

      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          onError?.("Unable to play this stream.");
        }
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = channel.streamUrl;
      video.play().catch(() => {});
    } else {
      video.src = channel.streamUrl;
    }

    return () => {
      hls?.destroy();
    };
  }, [channel.streamUrl]);

  return (
    <div className="w-full overflow-hidden rounded-2xl bg-black aspect-video">
      <video
        ref={videoRef}
        controls
        playsInline
        autoPlay
        className="w-full h-full"
      />
    </div>
  );
}
