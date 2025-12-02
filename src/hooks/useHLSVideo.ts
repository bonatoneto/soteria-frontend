"use client";

import Hls from "hls.js";
import { useEffect, useRef, useState } from "react";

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
      // Adiciona #t=0.1 para carregar o primeiro frame como thumbnail
      video.src = src.includes('#') ? src : `${src}#t=0.1`;
      setIsHLSSupported(false);
      setCurrentQuality("Original (MP4)");

      // Garante que o primeiro frame seja carregado
      video.load();

      return;
    }

    // Usa hls.js para TODOS os navegadores (incluindo Safari)
    // Motivo: hls.js tem controle adaptativo muito melhor que o suporte nativo do Safari
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 90,
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        startLevel: 0, // Começa na qualidade mais baixa (360p)
        capLevelToPlayerSize: true,
        abrEwmaDefaultEstimate: 500000, // Estimativa conservadora (500kbps)
        abrBandWidthFactor: 0.7, // Mais conservador (usa 70% da banda estimada)
        abrBandWidthUpFactor: 0.6, // Muito conservador para subir (precisa 60% de margem)
        abrMaxWithRealBitrate: true, // Usa bitrate real dos segmentos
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

      // Tratamento de erros
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              setError("Erro ao carregar vídeo");
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              setError("Erro de reprodução");
              hls.recoverMediaError();
              break;
            default:
              setError("Erro ao reproduzir vídeo");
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
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Fallback para Safari (iOS/macOS) com suporte nativo a HLS
      video.src = src;
      setIsHLSSupported(true);
      setCurrentQuality("auto");

      // Monitora resolução no Safari nativo
      const updateQuality = () => {
        if (video.videoWidth && video.videoHeight) {
          setCurrentQuality(`${video.videoHeight}p`);
        }
      };

      video.addEventListener('loadedmetadata', updateQuality);
      video.addEventListener('resize', updateQuality);

      return () => {
        video.removeEventListener('loadedmetadata', updateQuality);
        video.removeEventListener('resize', updateQuality);
      };
    } else {
      setError("Seu navegador não suporta reprodução de vídeo");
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
