"use client";

import Modal from "@components/Modal";
import { getYouTubeEmbedUrl } from "@functions/portofolio";
import { useCallback, useEffect, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaFilm,
  FaImages,
  FaTimes,
} from "react-icons/fa";
import useModal from "../../../hooks/useModal";

export interface PhotoPreviewProps {
  title?: string;
  portfolio?: string;
  photos?: string[];
  initialIndex?: number;
  mode?: "photo" | "video";
  videoUrl?: string;
}

interface LightboxContentProps {
  data: PhotoPreviewProps;
  onClose: () => void;
}

const LightboxContent: React.FC<LightboxContentProps> = ({ data, onClose }) => {
  const photos =
    data.photos && data.photos.length > 0
      ? data.photos
      : data.portfolio
        ? [data.portfolio]
        : [];
  const isVideoMode = data.mode === "video" && Boolean(data.videoUrl);
  const [activeIndex, setActiveIndex] = useState(() => {
    const start = data.initialIndex ?? 0;
    return start >= 0 && start < photos.length ? start : 0;
  });

  const hasMultiplePhotos = photos.length > 1;

  const goPrev = useCallback(() => {
    if (!hasMultiplePhotos) return;
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [hasMultiplePhotos, photos.length]);

  const goNext = useCallback(() => {
    if (!hasMultiplePhotos) return;
    setActiveIndex((prev) => (prev + 1) % photos.length);
  }, [hasMultiplePhotos, photos.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (!isVideoMode && event.key === "ArrowLeft") {
        goPrev();
      } else if (!isVideoMode && event.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, isVideoMode, onClose]);

  const currentPhoto = photos[activeIndex];

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E3C692]/40 bg-[#E3C692]/10 px-3 py-1 text-[11px] tracking-widest text-[#E3C692] uppercase">
            {isVideoMode ? (
              <>
                <FaFilm className="h-3 w-3" /> Project Film
              </>
            ) : (
              <>
                <FaImages className="h-3 w-3" />{" "}
                {photos.length > 0
                  ? `${activeIndex + 1} / ${photos.length}`
                  : "Preview"}
              </>
            )}
          </span>
          {data.title && (
            <h3 className="truncate text-sm font-light tracking-wider text-white uppercase sm:text-lg">
              {data.title}
            </h3>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E3C692]/60 hover:bg-white/15"
        >
          <FaTimes className="h-4 w-4" />
        </button>
      </div>

      {isVideoMode && data.videoUrl ? (
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
          <iframe
            src={getYouTubeEmbedUrl(data.videoUrl, true)}
            title={data.title ? `${data.title} video` : "Portfolio video"}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : currentPhoto ? (
        <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-black/40">
          <img
            src={currentPhoto}
            alt={
              data.title
                ? `${data.title} photo ${activeIndex + 1}`
                : "Portfolio preview"
            }
            className="mx-auto max-h-[68vh] w-auto max-w-full object-contain"
          />

          {hasMultiplePhotos && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-xs transition-all hover:scale-105 hover:border-[#E3C692] hover:bg-black/80"
              >
                <FaChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-xs transition-all hover:scale-105 hover:border-[#E3C692] hover:bg-black/80"
              >
                <FaChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      ) : null}

      {!isVideoMode && hasMultiplePhotos && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {photos.map((photo, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${photo}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View photo ${index + 1}`}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  isActive
                    ? "border-[#E3C692] opacity-100"
                    : "border-transparent opacity-55 hover:opacity-90"
                }`}
              >
                <img
                  src={photo}
                  alt={`${data.title ?? "Portfolio"} thumbnail ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const PhotoPreview = () => {
  const { data, modal, setModal } =
    useModal<PhotoPreviewProps>("portfolio-modal");

  const contentKey = data
    ? `${data.title ?? "item"}-${data.mode ?? "photo"}-${data.initialIndex ?? 0}-${data.videoUrl ?? data.portfolio ?? ""}`
    : "empty";

  return (
    <Modal
      visible={modal}
      centered
      onBackgroundClick={() => setModal(false)}
      className="w-[min(94vw,1040px)] max-h-[92vh] border border-white/10 bg-[#161523]! p-3! text-white sm:p-5!"
    >
      {data ? (
        <LightboxContent
          key={contentKey}
          data={data}
          onClose={() => setModal(false)}
        />
      ) : null}
    </Modal>
  );
};

export default PhotoPreview;
