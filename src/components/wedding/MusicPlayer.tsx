import { Pause, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { invitation } from "@/config/invitation";

const SONG_URL = `${import.meta.env.BASE_URL}song.mp3`;

type YTPlayerInstance = {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    el: HTMLElement,
    options: {
      videoId: string;
      width?: number | string;
      height?: number | string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Window unavailable"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error("YouTube IFrame API failed to initialize"));
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("Failed to load YouTube IFrame API"));
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

/**
 * Plays background music from `public/song.mp3` if available,
 * otherwise embeds the configured YouTube track via YouTube's IFrame Player API.
 */
export function MusicPlayer() {
  const youtubeId = invitation.music?.youtubeId;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);

  const [mode, setMode] = useState<"checking" | "local" | "youtube" | "none">("checking");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(SONG_URL, { method: "HEAD" })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get("content-type") ?? "";
        if (res.ok && !contentType.includes("text/html")) {
          setMode("local");
        } else {
          setMode(youtubeId ? "youtube" : "none");
        }
      })
      .catch(() => {
        if (!active) return;
        setMode(youtubeId ? "youtube" : "none");
      });

    return () => {
      active = false;
    };
  }, [youtubeId]);

  useEffect(() => {
    if (mode !== "youtube" || !youtubeId) return;

    let cancelled = false;
    ytReadyRef.current = false;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !ytContainerRef.current) return;

        // Clear any previous child before mounting the iframe
        ytContainerRef.current.innerHTML = "";
        const mountEl = document.createElement("div");
        ytContainerRef.current.appendChild(mountEl);

        const player = new YT.Player(mountEl, {
          videoId: youtubeId,
          width: 200,
          height: 200,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            modestbranding: 1,
            playsinline: 1,
            playlist: youtubeId,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              ytReadyRef.current = true;
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                player.unMute();
                player.setVolume(70);
                player.playVideo();
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const playingState = YT.PlayerState?.PLAYING ?? 1;
              const pausedState = YT.PlayerState?.PAUSED ?? 2;
              const endedState = YT.PlayerState?.ENDED ?? 0;
              if (event.data === playingState) {
                setPlaying(true);
              } else if (event.data === pausedState) {
                setPlaying(false);
              } else if (event.data === endedState) {
                player.playVideo();
              }
            },
            onError: () => {
              if (!cancelled) {
                setPlaying(false);
              }
            },
          },
        });

        ytPlayerRef.current = player;
      })
      .catch(() => {
        if (!cancelled) setMode("none");
      });

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
    };
  }, [mode, youtubeId]);

  useEffect(() => {
    if (mode !== "local" && mode !== "youtube") return;

    const handleOpen = () => {
      if (mode === "local") {
        const el = audioRef.current;
        if (!el) return;
        el.volume = 0.65;
        el.play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
        return;
      }

      if (ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(70);
        ytPlayerRef.current.playVideo();
      } else {
        pendingPlayRef.current = true;
      }
    };

    window.addEventListener("invitation:open", handleOpen);
    return () => window.removeEventListener("invitation:open", handleOpen);
  }, [mode]);

  if (mode === "checking" || mode === "none") return null;

  const toggle = () => {
    if (mode === "local") {
      const el = audioRef.current;
      if (!el) return;
      if (playing) {
        el.pause();
        setPlaying(false);
      } else {
        el.play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
      return;
    }

    if (ytPlayerRef.current && ytReadyRef.current) {
      if (playing) {
        ytPlayerRef.current.pauseVideo();
        setPlaying(false);
      } else {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(70);
        ytPlayerRef.current.playVideo();
      }
    } else {
      pendingPlayRef.current = true;
    }
  };

  return (
    <>
      {mode === "local" ? (
        <audio
          ref={audioRef}
          src={SONG_URL}
          loop
          preload="auto"
          onEnded={() => setPlaying(false)}
          onError={() => setMode(youtubeId ? "youtube" : "none")}
        />
      ) : (
        <div
          ref={ytContainerRef}
          aria-hidden
          className="pointer-events-none fixed right-0 bottom-0 z-0 h-[200px] w-[200px] opacity-[0.001]"
        />
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-parchment/90 px-4 py-2 text-[0.65rem] tracking-[0.2em] text-pine uppercase shadow-[0_10px_25px_-12px_var(--color-ink)] backdrop-blur-sm transition-transform hover:bg-parchment active:scale-95"
      >
        {playing ? (
          <>
            <Pause className="size-3.5 text-gold" aria-hidden />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Volume2 className="size-3.5 text-gold" aria-hidden />
            <span>Music</span>
          </>
        )}
      </button>
    </>
  );
}
