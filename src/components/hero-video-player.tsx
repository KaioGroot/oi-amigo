import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Slider } from "./ui/slider";

export function formatVideoTime(seconds: number) {
  const total = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function HeroVideoPlayer({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTap = useRef({ time: 0, side: "" });
  const interacting = useRef(false);
  const keyboardControl = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [notice, setNotice] = useState("");
  const [ready, setReady] = useState(false);

  const reveal = useCallback(() => {
    setVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!videoRef.current?.paused && !interacting.current && !keyboardControl.current)
        setVisible(false);
    }, 3000);
  }, []);

  useEffect(() => {
    setReady(true);
    const video = videoRef.current;
    if (video) {
      // React does not reliably apply the muted attribute as a property, and
      // browsers block autoplay with sound: force muted, then start playback.
      video.muted = true;
      setMuted(true);
      setVolume(video.volume);
      setDuration(Number.isFinite(video.duration) ? video.duration : 0);
      if (video.paused) {
        void video
          .play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      } else setPlaying(true);
    }
    const syncFullscreen = () => {
      setFullscreen(document.fullscreenElement === surfaceRef.current);
      reveal();
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    reveal();
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      for (const timer of [hideTimer, clickTimer, feedbackTimer])
        if (timer.current) clearTimeout(timer.current);
    };
  }, [reveal]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    setNotice("");
    if (video.paused)
      void video.play().catch(() => setNotice("Toque em reproduzir para tentar novamente."));
    else video.pause();
    reveal();
  };

  const seek = (seconds: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    video.currentTime = Math.max(0, Math.min(video.duration, seconds));
    setCurrent(video.currentTime);
    reveal();
  };

  const skip = (seconds: number) => {
    seek((videoRef.current?.currentTime ?? 0) + seconds);
    setFeedback(seconds > 0 ? "+10s" : "−10s");
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setFeedback(""), 700);
  };

  const changeVolume = (value: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = Math.min(1, Math.max(0, value));
    video.muted = video.volume === 0;
    setVolume(video.volume);
    setMuted(video.muted);
    reveal();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted || video.volume === 0) {
      if (video.volume === 0) video.volume = 0.5;
      video.muted = false;
    } else video.muted = true;
    setMuted(video.muted);
    setVolume(video.volume);
    reveal();
  };

  const toggleFullscreen = async () => {
    reveal();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (surfaceRef.current?.requestFullscreen) await surfaceRef.current.requestFullscreen();
      else setNotice("Este navegador não permite tela cheia com controles personalizados.");
    } catch {
      setNotice("Não foi possível abrir a tela cheia neste navegador.");
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target as HTMLElement;
    // Sliders retain their own arrow-key behavior; buttons retain Space/Enter.
    if (target.closest('[role="slider"]')) return;
    const key = event.key.toLowerCase();
    if ((key === " " || key === "enter") && target.closest("button")) return;
    const actions: Record<string, () => void> = {
      " ": togglePlayback,
      k: togglePlayback,
      arrowleft: () => skip(-10),
      arrowright: () => skip(10),
      arrowup: () => changeVolume((videoRef.current?.volume ?? 1) + 0.1),
      arrowdown: () => changeVolume((videoRef.current?.volume ?? 1) - 0.1),
      m: toggleMute,
      f: () => {
        void toggleFullscreen();
      },
    };
    const action = actions[key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  const onVideoPointerUp = (event: PointerEvent<HTMLVideoElement>) => {
    if (event.button !== 0) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const side = event.clientX - bounds.left < bounds.width / 2 ? "left" : "right";
    const now = Date.now();
    if (now - lastTap.current.time < 300 && side === lastTap.current.side) {
      if (clickTimer.current) clearTimeout(clickTimer.current);
      lastTap.current = { time: 0, side: "" };
      skip(side === "left" ? -10 : 10);
      return;
    }
    lastTap.current = { time: now, side };
    const wakeOnly = event.pointerType === "touch" && !visible;
    keyboardControl.current = false;
    surfaceRef.current?.focus({ preventScroll: true });
    reveal();
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (!wakeOnly) clickTimer.current = setTimeout(togglePlayback, 300);
  };

  return (
    <div className="hero-player mx-auto w-full max-w-[300px] lg:max-w-[320px]">
      <div className="hero-player-frame">
        <div
          ref={surfaceRef}
          className="hero-player-surface cinema-player"
          role="region"
          aria-label="Player do Mundo das Descobertas Kids"
          tabIndex={0}
          data-ready={ready}
          data-controls-visible={visible}
          data-playing={playing}
          onKeyDown={onKeyDown}
          onPointerMove={(event) => {
            if (event.pointerType !== "touch") reveal();
          }}
          onFocusCapture={(event) => {
            keyboardControl.current =
              event.target !== surfaceRef.current && event.target.matches(":focus-visible");
            reveal();
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              keyboardControl.current = false;
              reveal();
            }
          }}
        >
          <video
            ref={videoRef}
            aria-label="Vídeo de apresentação do Mundo das Descobertas Kids"
            src={src}
            poster={poster}
            width={720}
            height={1280}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="cinema-video"
            onPointerUp={onVideoPointerUp}
            onPlay={() => {
              setPlaying(true);
              reveal();
            }}
            onPause={() => {
              setPlaying(false);
              reveal();
            }}
            onLoadedMetadata={(event) => {
              setDuration(event.currentTarget.duration);
              setCurrent(event.currentTarget.currentTime);
            }}
            onDurationChange={(event) =>
              setDuration(
                Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0,
              )
            }
            onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
            onVolumeChange={(event) => {
              setMuted(event.currentTarget.muted);
              setVolume(event.currentTarget.volume);
            }}
            onError={() => {
              setNotice("Não foi possível carregar o vídeo. Tente recarregar a página.");
              reveal();
            }}
          />

          <div className="cinema-top cinema-fade" aria-hidden={!visible}>
            <span className="cinema-title">Mundo das Descobertas Kids</span>
            <span className="hero-player-badge cinema-badge">
              <Play size={11} fill="currentColor" aria-hidden="true" />
              Veja como funciona
            </span>
          </div>

          {!playing && (
            <button
              type="button"
              className="cinema-center"
              aria-label="Reproduzir vídeo"
              onClick={togglePlayback}
            >
              <Play size={32} fill="currentColor" aria-hidden="true" />
            </button>
          )}
          <span
            className={`cinema-feedback ${feedback ? "is-active" : ""}`}
            data-side={feedback.startsWith("+") ? "right" : "left"}
            role="status"
            aria-live="polite"
          >
            {feedback}
          </span>
          {notice && (
            <p className="cinema-notice" role="status">
              {notice}
            </p>
          )}

          <div
            className="cinema-bottom cinema-fade"
            inert={!visible}
            onPointerEnter={() => {
              interacting.current = true;
              reveal();
            }}
            onPointerLeave={() => {
              if (!surfaceRef.current?.querySelector('[data-state="active"]'))
                interacting.current = false;
              reveal();
            }}
          >
            <div
              className="cinema-progress-wrap"
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                setPreview(
                  Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * duration,
                );
              }}
              onPointerLeave={() => setPreview(null)}
              onPointerDown={() => {
                interacting.current = true;
              }}
              onPointerUp={() => {
                interacting.current = false;
                reveal();
              }}
              onPointerCancel={() => {
                interacting.current = false;
                reveal();
              }}
            >
              {preview !== null && duration > 0 && (
                <span
                  className="cinema-preview"
                  style={{ left: `${Math.max(8, Math.min(92, (preview / duration) * 100))}%` }}
                >
                  {formatVideoTime(preview)}
                </span>
              )}
              <Slider
                className="cinema-progress"
                aria-label="Progresso do vídeo"
                min={0}
                max={duration || 1}
                step={0.1}
                value={[Math.min(current, duration || 1)]}
                disabled={!duration}
                aria-valuetext={`${formatVideoTime(current)} de ${formatVideoTime(duration)}`}
                onValueChange={([value]) => {
                  if (value !== undefined) seek(value);
                }}
                onValueCommit={() => {
                  interacting.current = false;
                  reveal();
                }}
              />
            </div>
            <div className="cinema-time" aria-label="Tempo do vídeo">
              {formatVideoTime(current)} <span>/ {formatVideoTime(duration)}</span>
            </div>
            <div className="cinema-toolbar">
              <button
                type="button"
                className="cinema-button"
                aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
                onClick={togglePlayback}
              >
                {playing ? (
                  <Pause size={20} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Play size={20} fill="currentColor" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="cinema-button cinema-skip"
                aria-label="Voltar 10 segundos"
                onClick={() => skip(-10)}
              >
                <RotateCcw size={23} aria-hidden="true" />
                <span aria-hidden="true">10</span>
              </button>
              <button
                type="button"
                className="cinema-button cinema-skip"
                aria-label="Avançar 10 segundos"
                onClick={() => skip(10)}
              >
                <RotateCw size={23} aria-hidden="true" />
                <span aria-hidden="true">10</span>
              </button>
              <div className="cinema-volume">
                <button
                  type="button"
                  className="cinema-button cinema-mute"
                  aria-label={muted || volume === 0 ? "Ativar som do vídeo" : "Silenciar vídeo"}
                  aria-pressed={!muted && volume > 0}
                  onClick={toggleMute}
                >
                  {muted || volume === 0 ? (
                    <VolumeX size={20} aria-hidden="true" />
                  ) : (
                    <Volume2 size={20} aria-hidden="true" />
                  )}
                </button>
                <div className="cinema-volume-slider">
                  <Slider
                    className="cinema-volume-range"
                    aria-label="Volume do vídeo"
                    aria-valuetext={`${Math.round((muted ? 0 : volume) * 100)}%`}
                    value={[muted ? 0 : volume]}
                    min={0}
                    max={1}
                    step={0.05}
                    onValueChange={([value]) => {
                      if (value !== undefined) changeVolume(value);
                    }}
                  />
                </div>
              </div>
              <button
                type="button"
                className="cinema-button cinema-fullscreen"
                aria-label={fullscreen ? "Sair da tela cheia" : "Entrar em tela cheia"}
                onClick={() => {
                  void toggleFullscreen();
                }}
              >
                {fullscreen ? (
                  <Minimize size={20} aria-hidden="true" />
                ) : (
                  <Maximize size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
