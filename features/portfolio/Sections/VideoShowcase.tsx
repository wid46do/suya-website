"use client";

import {
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from "@functions/portofolio";
import { useState } from "react";
import { FaExpand, FaFilm, FaPlay } from "react-icons/fa";

interface VideoShowcaseProps {
  title: string;
  videoUrl: string;
  fallbackPoster?: string;
  onOpenTheater: () => void;
  className?: string;
}

const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  title,
  videoUrl,
  fallbackPoster,
  onOpenTheater,
  className = "",
}) => {
  const youtubePoster = getYouTubeThumbnailUrl(videoUrl);
  const [posterSrc, setPosterSrc] = useState<string | null>(
    youtubePoster ?? fallbackPoster ?? null
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePosterFallback = () => {
    if (fallbackPoster && posterSrc !== fallbackPoster) {
      setPosterSrc(fallbackPoster);
    } else {
      setPosterSrc(null);
    }
  };

  return (
    <div
      className={`group relative aspect-video w-full overflow-hidden rounded-xl bg-[#161523] shadow-md ${className}`}
    >
      {isPlaying ? (
        <iframe
          src={getYouTubeEmbedUrl(videoUrl, true)}
          title={`${title} video`}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          {posterSrc ? (
            <img
              src={posterSrc}
              alt={`${title} film preview`}
              onError={handlePosterFallback}
              onLoad={(event) => {
                if (
                  event.currentTarget.naturalWidth <= 120 &&
                  fallbackPoster &&
                  posterSrc !== fallbackPoster
                ) {
                  setPosterSrc(fallbackPoster);
                }
              }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-linear-to-br from-[#222133] to-[#0d0d18]" />
          )}

          <div className="absolute inset-0 bg-linear-to-t from-[#00002F]/80 via-[#00002F]/25 to-[#00002F]/25 transition-opacity duration-300 group-hover:opacity-90" />

          <div className="absolute top-3 right-3 left-3 z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#161523]/70 px-3 py-1 text-[11px] tracking-widest text-[#E3C692] uppercase backdrop-blur-xs">
              <FaFilm className="h-3 w-3" /> Project Film
            </span>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onOpenTheater();
              }}
              aria-label={`Open ${title} video in theater mode`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#161523]/70 px-3 py-1 text-[11px] tracking-wider text-white uppercase backdrop-blur-xs transition-colors hover:border-[#E3C692]/60 hover:text-[#E3C692]"
            >
              <FaExpand className="h-2.5 w-2.5" />
              <span className="hidden sm:inline">Theater</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${title} video`}
            className="absolute inset-0 z-1 flex flex-col items-center justify-center gap-3 text-white"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#E3C692]/70 bg-[#222133]/80 pl-1 text-[#E3C692] shadow-xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E3C692] group-hover:text-[#222133] md:h-20 md:w-20">
              <FaPlay className="h-5 w-5 md:h-6 md:w-6" />
            </span>
            <span className="text-xs tracking-[0.25em] text-white/90 uppercase">
              Watch Film
            </span>
          </button>
        </>
      )}
    </div>
  );
};

export default VideoShowcase;
