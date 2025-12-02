"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface UseHLSVideoOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  src: string;
  isInView: boolean;
}

interface UseHLSVideoReturn {
  isHLSSupported: boolean;
  currentQuality: string;
  availableQualities: string[];
  isBuffering: boolean;
  error: string | null;
}

export function useHLSVideo({
  videoRef,
  src,
  isInView,
}: UseHLSVideoOptions): UseHLSVideoReturn {
  const hlsRef = useRef<Hls | null>(null);
  const [isHLSSupported, setIsHLSSupported] = useState(false);
  const [currentQuality, setCurrentQuality] = useState<string>("auto");
  const [availableQualities, setAvailableQualities] = useState<string[]>([]);
  const [isBuffering, setIsBuffering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isInView) return;

    // Verifica se o vídeo é HLS (.m3u8)
    const isHLS = src.includes(".m3u8");

    if (!isHLS) {
      // Se não for HLS, usa o vídeo normal (MP4)
      video.src = src;
      setIsHLSSupported(false);
      setCurrentQuality("Original (MP4)");
      return;
    }

    // Verifica suporte nativo a HLS (Safari)
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      setIsHLSSupported(true);
      setCurrentQuality("auto (nativo)");
      return;
    }

    // Usa hls.js para outros navegadores
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 90,
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        startLevel: -1, // Auto quality inicial
        capLevelToPlayerSize: true, // Limita qualidade ao tamanho do player
      });

      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(video);

      // Detecta qualidades disponíveis
      hls.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
        const qualities = data.levels.map((level) => `${level.height}p`);
        setAvailableQualities(["auto", ...qualities]);
        setCurrentQuality("auto");
      });

      // Monitora mudança de qualidade
      hls.on(Hls.Events.LEVEL_SWITCHED, (_event, data) => {
        const level = hls.levels[data.level];
        setCurrentQuality(`${level.height}p`);
      });

      // Detecta buffering
      hls.on(Hls.Events.BUFFER_APPENDING, () => setIsBuffering(false));
      hls.on(Hls.Events.BUFFER_APPENDED, () => setIsBuffering(false));

      // Erros
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              setError("Erro de rede ao carregar vídeo");
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              setError("Erro de mídia");
              hls.recoverMediaError();
              break;
            default:
              setError("Erro fatal no player");
              hls.destroy();
              break;
          }
        }
      });

      setIsHLSSupported(true);

      return () => {
        if (hlsRef.current) {
          hlsRef.current.destroy();
          hlsRef.current = null;
        }
      };
    } else {
      setError("Navegador não suporta HLS");
    }
  }, [videoRef, src, isInView]);

  // Monitora buffering do vídeo nativo
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleWaiting = () => setIsBuffering(true);
    const handleCanPlay = () => setIsBuffering(false);
    const handlePlaying = () => setIsBuffering(false);

    video.addEventListener("waiting", handleWaiting);
    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("playing", handlePlaying);

    return () => {
      video.removeEventListener("waiting", handleWaiting);
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("playing", handlePlaying);
    };
  }, [videoRef]);

  return {
    isHLSSupported,
    currentQuality,
    availableQualities,
    isBuffering,
    error,
  };
}
