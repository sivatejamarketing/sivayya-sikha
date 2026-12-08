import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, Maximize, Minimize, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import type { StudioVideoItem } from '../data/videos';

interface StudioVideoPlayerProps {
  video: StudioVideoItem;
  autoPlay?: boolean;
}

function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function StudioVideoPlayer({ video, autoPlay = false }: StudioVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const hasExternalSource = Boolean(video.videoUrl && video.videoUrl.trim().length > 0);

  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(video.durationSeconds || 90);
  const [mediaError, setMediaError] = useState<string | null>(null);

  // Reset playback state when active video changes
  useEffect(() => {
    setCurrentTime(0);
    setDuration(video.durationSeconds || 90);
    setMediaError(null);
    setIsPlaying(autoPlay);
  }, [video.id, video.videoUrl, video.durationSeconds, autoPlay]);

  // Listen for fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Load thumbnail image for the sample studio film canvas
  useEffect(() => {
    if (hasExternalSource) return;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = video.thumbnail;
    img.onload = () => {
      imageRef.current = img;
    };
    return () => {
      imageRef.current = null;
    };
  }, [video.thumbnail, hasExternalSource]);

  // Subtle ambient gallery room-tone synthesizer for sample reels when unmuted
  const updateAmbientAudio = useCallback((playing: boolean, muted: boolean) => {
    if (hasExternalSource) return;
    if (!playing || muted) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.15);
      }
      return;
    }

    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.value = 110;
        osc2.type = 'triangle';
        osc2.frequency.value = 164.81;

        filter.type = 'lowpass';
        filter.frequency.value = 260;

        gain.gain.value = 0;

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();

        audioCtxRef.current = ctx;
        gainRef.current = gain;
      }

      if (audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume();
      }
      if (gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0.035, audioCtxRef.current.currentTime, 0.25);
      }
    } catch {
      // Ignore audio autoplay restriction if browser blocks AudioContext
    }
  }, [hasExternalSource]);

  useEffect(() => {
    updateAmbientAudio(isPlaying, isMuted);
  }, [isPlaying, isMuted, updateAmbientAudio]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
        gainRef.current = null;
      }
    };
  }, []);

  // Sync HTML5 video play/pause when external videoUrl is configured
  useEffect(() => {
    if (!hasExternalSource || !videoRef.current) return;
    const el = videoRef.current;
    el.muted = isMuted;
    if (isPlaying) {
      el.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      el.pause();
    }
  }, [hasExternalSource, isPlaying, isMuted, video.videoUrl]);

  // Canvas film reel animation loop for sample placeholders
  useEffect(() => {
    if (hasExternalSource) return;

    let rafId = 0;
    let lastTimestamp = performance.now();
    let elapsed = currentTime;

    const particles = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.7 + (i % 3) * 0.55,
      speed: 0.008 + (i % 5) * 0.003,
      phase: i * 1.1,
    }));

    const drawFrame = (now: number) => {
      const dt = Math.min(0.1, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (isPlaying) {
        elapsed += dt;
        if (elapsed >= duration) {
          elapsed = 0;
        }
        setCurrentTime(elapsed);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = '#141312';
          ctx.fillRect(0, 0, w, h);

          const progress = duration > 0 ? elapsed / duration : 0;

          // Ken Burns slow architectural pan & zoom
          const img = imageRef.current;
          if (img && img.complete && img.naturalWidth > 0) {
            const scale = 1.04 + Math.sin(progress * Math.PI) * 0.11;
            const panX = Math.sin(progress * Math.PI * 2) * 28;
            const panY = Math.cos(progress * Math.PI * 1.5) * 14;

            const imgRatio = img.naturalWidth / img.naturalHeight;
            const canvasRatio = w / h;
            let drawW = w * scale;
            let drawH = h * scale;

            if (imgRatio > canvasRatio) {
              drawW = drawH * imgRatio;
            } else {
              drawH = drawW / imgRatio;
            }

            const dx = (w - drawW) / 2 + panX;
            const dy = (h - drawH) / 2 + panY;

            ctx.save();
            ctx.globalAlpha = 0.92;
            ctx.drawImage(img, dx, dy, drawW, drawH);
            ctx.restore();
          }

          // Cinematic gallery chiaroscuro vignette
          const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.15, w * 0.5, h * 0.5, w * 0.72);
          grad.addColorStop(0, 'rgba(23, 23, 23, 0.06)');
          grad.addColorStop(0.75, 'rgba(23, 23, 23, 0.52)');
          grad.addColorStop(1, 'rgba(15, 14, 13, 0.88)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          // Subtle warm antique-gold studio light sweep
          const sweepX = w * (0.2 + 0.6 * Math.sin(elapsed * 0.25));
          const goldGlow = ctx.createRadialGradient(sweepX, h * 0.18, 10, sweepX, h * 0.18, w * 0.45);
          goldGlow.addColorStop(0, 'rgba(182, 154, 112, 0.16)');
          goldGlow.addColorStop(1, 'rgba(182, 154, 112, 0)');
          ctx.fillStyle = goldGlow;
          ctx.fillRect(0, 0, w, h);

          // Drifting marble dust motes
          ctx.fillStyle = 'rgba(242, 238, 229, 0.32)';
          for (const p of particles) {
            const px = ((p.x + elapsed * p.speed * 0.5) % 1) * w;
            const py = ((p.y - elapsed * p.speed + 10) % 1) * h;
            const alpha = 0.15 + 0.25 * Math.sin(elapsed * 1.4 + p.phase);
            ctx.globalAlpha = Math.max(0.04, alpha);
            ctx.beginPath();
            ctx.arc(px, py, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;

          // Subtle letterbox framing lines
          ctx.strokeStyle = 'rgba(182, 154, 112, 0.28)';
          ctx.lineWidth = 1;
          ctx.strokeRect(24, 24, w - 48, h - 48);
        }
      }

      if (isPlaying) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [hasExternalSource, isPlaying, duration, video.id]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setCurrentTime(0);
    if (hasExternalSource && videoRef.current) {
      videoRef.current.currentTime = 0;
    }
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (hasExternalSource && videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in certain embedded environments
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video bg-[#121110] border border-[#B69A70]/30 overflow-hidden select-none group"
    >
      {hasExternalSource ? (
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnail}
          playsInline
          onClick={togglePlay}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setMediaError('Unable to load the configured video URL. Please verify the video link or format (.mp4 / .webm).');
            setIsPlaying(false);
          }}
          className="w-full h-full object-cover cursor-pointer"
        />
      ) : (
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        />
      )}

      {/* Subtle caption overlay for sample studio reels */}
      {!hasExternalSource && (
        <div className="pointer-events-none absolute top-5 left-6 right-6 flex items-center justify-between gap-4">
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#F2EEE5]/80 bg-[#171717]/75 px-3 py-1.5 border border-[#B69A70]/30">
            {video.reelCaption}
          </span>
          <span className="hidden sm:inline-block text-[11px] tracking-[0.14em] uppercase text-[#B69A70] bg-[#171717]/75 px-3 py-1.5 border border-[#B69A70]/25">
            Sample Studio Reel
          </span>
        </div>
      )}

      {/* Error state if external video URL fails */}
      {mediaError && (
        <div className="absolute inset-0 bg-[#171717]/90 flex flex-col items-center justify-center p-6 text-center">
          <p className="font-serif text-xl text-[#F2EEE5]">Video Playback Unavailable</p>
          <p className="mt-2 text-sm text-[#F2EEE5]/70 max-w-md">{mediaError}</p>
        </div>
      )}

      {/* Center Play Overlay when paused */}
      {!isPlaying && !mediaError && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${video.title}`}
          className="absolute inset-0 flex items-center justify-center bg-[#171717]/35 transition-colors hover:bg-[#171717]/20 cursor-pointer"
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#171717]/85 border border-[#B69A70] flex items-center justify-center text-[#B69A70] transition-transform duration-200 hover:scale-105">
            <Play className="w-7 h-7 fill-current ml-1" />
          </span>
        </button>
      )}

      {/* Bottom Control Bar */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171717] via-[#171717]/85 to-transparent pt-10 pb-4 px-4 sm:px-6">
        {/* Scrubbable Progress Range */}
        <div className="relative flex items-center mb-3">
          <div className="w-full h-1 bg-[#F2EEE5]/20 relative overflow-hidden">
            <div
              className="h-full bg-[#B69A70]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration}
            step={0.5}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Seek video timeline"
            className="absolute inset-0 w-full h-4 -top-1.5 opacity-0 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="inline-flex items-center justify-center w-9 h-9 border border-[#B69A70]/40 text-[#F2EEE5] hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart video"
              className="inline-flex items-center justify-center w-9 h-9 border border-[#F2EEE5]/20 text-[#F2EEE5]/80 hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex items-center justify-center w-9 h-9 border border-[#F2EEE5]/20 text-[#F2EEE5]/80 hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <span className="text-xs text-[#F2EEE5]/80 tabular-nums ml-1">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="inline-flex items-center justify-center w-9 h-9 border border-[#F2EEE5]/20 text-[#F2EEE5]/80 hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
