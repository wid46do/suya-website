"use client";

import Responsive from "@components/Responsive";
import { PhotoPreviewProps } from "@features/portfolio/PhotoPreview";
import {
  getPortfolioId,
  PortfolioCategory,
  PortfolioItem,
  Portos,
} from "@functions/portofolio";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaExpandAlt,
  FaFilm,
  FaImages,
} from "react-icons/fa";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import useModal from "../../../hooks/useModal";
import VideoShowcase from "./VideoShowcase";

interface Props {
  targetPortfolioId?: string;
}

type FilterOption = "All" | "With Video" | PortfolioCategory;

interface PhotoTileProps {
  src: string;
  alt: string;
  onClick: () => void;
  className?: string;
  remainingCount?: number;
}

const PhotoTile: React.FC<PhotoTileProps> = ({
  src,
  alt,
  onClick,
  className = "",
  remainingCount,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={`Preview ${alt}`}
    className={`group relative overflow-hidden rounded-xl bg-slate-100 text-left ${className}`}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-[#00002F]/0 transition-colors duration-300 group-hover:bg-[#00002F]/30" />

    {remainingCount && remainingCount > 0 ? (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#161523]/65 text-white backdrop-blur-[1px] transition-colors group-hover:bg-[#161523]/75">
        <span className="text-2xl font-light tracking-wider text-[#E3C692]">
          +{remainingCount}
        </span>
        <span className="text-xs tracking-widest uppercase">More Photos</span>
      </div>
    ) : (
      <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#161523]/70 text-white opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100">
        <FaExpandAlt className="h-3 w-3" />
      </span>
    )}
  </button>
);

const buildProjectPhotos = (porto: PortfolioItem): string[] => {
  const list: string[] = [];
  if (porto.verticalImg) list.push(porto.verticalImg);
  if (porto.horizontalImg) list.push(porto.horizontalImg);
  list.push(...porto.photo);
  return list;
};

const Sections: React.FC<Props> = ({ targetPortfolioId }) => {
  const { setData } = useModal<PhotoPreviewProps>("portfolio-modal");
  const pathName = usePathname();
  const locale = pathName?.split("/")[1] || "en";
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  useEffect(() => {
    if (!targetPortfolioId) return;

    const scrollTimer = window.setTimeout(() => {
      document
        .getElementById(targetPortfolioId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);

    return () => window.clearTimeout(scrollTimer);
  }, [targetPortfolioId]);

  const filterCounts = useMemo(
    () => ({
      All: Portos.length,
      "With Video": Portos.filter((item) => Boolean(item.video)).length,
      Residential: Portos.filter((item) => item.category === "Residential")
        .length,
      Commercial: Portos.filter((item) => item.category === "Commercial")
        .length,
      Hospitality: Portos.filter((item) => item.category === "Hospitality")
        .length,
    }),
    [],
  );

  const filterOptions: FilterOption[] = [
    "All",
    "With Video",
    "Residential",
    "Commercial",
    "Hospitality",
  ];

  const filteredPortos = useMemo(() => {
    if (activeFilter === "All") return Portos;
    if (activeFilter === "With Video") {
      return Portos.filter((item) => Boolean(item.video));
    }
    return Portos.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const openPhotoModal = (
    porto: PortfolioItem,
    allPhotos: string[],
    photoUrl: string,
  ) => {
    const foundIndex = allPhotos.indexOf(photoUrl);
    setData({
      mode: "photo",
      title: porto.title,
      photos: allPhotos,
      initialIndex: foundIndex >= 0 ? foundIndex : 0,
      portfolio: photoUrl,
    });
  };

  const openVideoModal = (porto: PortfolioItem) => {
    if (!porto.video) return;
    setData({
      mode: "video",
      title: porto.title,
      videoUrl: porto.video,
    });
  };

  const jumpToPortfolio = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Responsive className="pt-0 md:pt-4">
      <div className="mb-12 flex flex-col gap-5 border-b border-base-border pb-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-wider uppercase transition-all ${
                  isActive
                    ? "border-[#222133] bg-[#222133] text-white shadow-sm"
                    : "border-base-border bg-white text-[#222133] hover:border-[#222133]/50"
                }`}
              >
                {option === "With Video" && (
                  <FaFilm
                    className={`h-3 w-3 ${isActive ? "text-[#E3C692]" : "text-[#222133]/70"}`}
                  />
                )}
                <span>{option}</span>
                <span
                  className={`text-[11px] ${isActive ? "text-[#E3C692]" : "text-slate-400"}`}
                >
                  {filterCounts[option]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filteredPortos.map((porto, idx) => {
            const id = getPortfolioId(porto.title);
            return (
              <button
                key={id}
                type="button"
                onClick={() => jumpToPortfolio(id)}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-base-border/80 bg-slate-50/70 px-3 py-1.5 text-xs text-[#222133] transition-colors hover:border-[#222133]/40 hover:bg-white"
              >
                <span className="font-mono text-[10px] text-slate-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="uppercase">{porto.title}</span>
                {porto.video && (
                  <FaFilm className="h-2.5 w-2.5 text-[#b58d46]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-20 md:gap-28">
        {filteredPortos.map((porto, index) => {
          const portfolioId = getPortfolioId(porto.title);
          const allPhotos = buildProjectPhotos(porto);
          const detailHref = `/${locale}/detail-portofolio?title=${encodeURIComponent(porto.title)}`;
          const isReversed = index % 2 === 1;
          const sliderId = `porto-slider-${portfolioId}`;

          return (
            <motion.section
              key={portfolioId}
              id={portfolioId}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 flex flex-col gap-6 border-b border-base-border/70 pb-16 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-widest uppercase">
                    <span className="font-mono text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-slate-300">/</span>
                    <span className="rounded-full border border-base-border px-2.5 py-0.5 text-[#222133]/80">
                      {porto.category}
                    </span>
                    {porto.video && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#222133] px-2.5 py-0.5 text-[#E3C692]">
                        <FaFilm className="h-2.5 w-2.5" /> Film
                      </span>
                    )}
                  </div>

                  <Link href={detailHref} className="group inline-block w-fit">
                    <h2 className="font-extralight tracking-wide text-[#222133] uppercase transition-colors group-hover:text-[#575480]">
                      {porto.title}
                    </h2>
                  </Link>
                </div>

                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs tracking-wider text-slate-500 uppercase">
                    <FaImages className="h-3.5 w-3.5" />
                    {allPhotos.length} Photos
                  </span>

                  {/* <Link
                    href={detailHref}
                    className="group inline-flex items-center gap-2 border border-[#222133] px-4 py-2 text-xs tracking-widest text-[#222133] uppercase transition-colors hover:bg-[#222133] hover:text-white"
                  >
                    <span>Explore</span>
                    <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </Link> */}
                </div>
              </div>

              {porto.video ? (
                porto.verticalImg ? (
                  <div className="flex flex-col gap-4 md:flex-row">
                    <PhotoTile
                      src={porto.verticalImg}
                      alt={`${porto.title} vertical feature`}
                      onClick={() =>
                        openPhotoModal(porto, allPhotos, porto.verticalImg!)
                      }
                      className="aspect-[3/4] w-full md:aspect-auto md:w-1/3"
                    />
                    <div className="flex flex-1 flex-col gap-4">
                      <VideoShowcase
                        title={porto.title}
                        videoUrl={porto.video}
                        fallbackPoster={porto.horizontalImg ?? porto.photo[0]}
                        onOpenTheater={() => openVideoModal(porto)}
                      />
                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {porto.photo.slice(0, 3).map((photo, photoIdx) => (
                          <PhotoTile
                            key={photo}
                            src={photo}
                            alt={`${porto.title} photo ${photoIdx + 1}`}
                            onClick={() =>
                              openPhotoModal(porto, allPhotos, photo)
                            }
                            remainingCount={
                              photoIdx === 2 && porto.photo.length > 3
                                ? porto.photo.length - 3
                                : undefined
                            }
                            className="aspect-[4/3]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : porto.photo.length >= 5 ? (
                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                      <div className="lg:col-span-8">
                        <VideoShowcase
                          title={porto.title}
                          videoUrl={porto.video}
                          fallbackPoster={porto.horizontalImg ?? porto.photo[0]}
                          onOpenTheater={() => openVideoModal(porto)}
                          className="h-full"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
                        {porto.photo.slice(0, 2).map((photo, photoIdx) => (
                          <PhotoTile
                            key={photo}
                            src={photo}
                            alt={`${porto.title} highlight ${photoIdx + 1}`}
                            onClick={() =>
                              openPhotoModal(porto, allPhotos, photo)
                            }
                            className="aspect-[4/3] lg:aspect-video"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                      {porto.photo.slice(2, 6).map((photo, photoIdx) => (
                        <PhotoTile
                          key={photo}
                          src={photo}
                          alt={`${porto.title} photo ${photoIdx + 3}`}
                          onClick={() =>
                            openPhotoModal(porto, allPhotos, photo)
                          }
                          remainingCount={
                            photoIdx === 3 && porto.photo.length > 6
                              ? porto.photo.length - 6
                              : undefined
                          }
                          className="aspect-[4/3]"
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <VideoShowcase
                      title={porto.title}
                      videoUrl={porto.video}
                      fallbackPoster={porto.horizontalImg ?? porto.photo[0]}
                      onOpenTheater={() => openVideoModal(porto)}
                    />
                    <div
                      className={`grid grid-cols-2 gap-4 ${
                        porto.photo.length === 3
                          ? "sm:grid-cols-3"
                          : "sm:grid-cols-4"
                      }`}
                    >
                      {porto.photo.map((photo, photoIdx) => (
                        <PhotoTile
                          key={photo}
                          src={photo}
                          alt={`${porto.title} photo ${photoIdx + 1}`}
                          onClick={() =>
                            openPhotoModal(porto, allPhotos, photo)
                          }
                          className="aspect-[4/3]"
                        />
                      ))}
                    </div>
                  </div>
                )
              ) : porto.verticalImg ? (
                <div
                  className={`flex flex-col gap-4 ${
                    isReversed ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <PhotoTile
                    src={porto.verticalImg}
                    alt={`${porto.title} vertical feature`}
                    onClick={() =>
                      openPhotoModal(porto, allPhotos, porto.verticalImg!)
                    }
                    className="aspect-[3/4] w-full md:aspect-auto md:w-1/3"
                  />
                  <div className="flex flex-1 flex-col gap-4">
                    {porto.horizontalImg && (
                      <PhotoTile
                        src={porto.horizontalImg}
                        alt={`${porto.title} horizontal feature`}
                        onClick={() =>
                          openPhotoModal(porto, allPhotos, porto.horizontalImg!)
                        }
                        className="aspect-video w-full"
                      />
                    )}
                    <div className="grid h-full grid-cols-2 gap-4">
                      {porto.photo.map((photo, photoIdx) => (
                        <PhotoTile
                          key={photo}
                          src={photo}
                          alt={`${porto.title} photo ${photoIdx + 1}`}
                          onClick={() =>
                            openPhotoModal(porto, allPhotos, photo)
                          }
                          className="aspect-[4/3]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : porto.photo.length > 6 ? (
                <div className="flex flex-col gap-4">
                  <Swiper
                    modules={[Navigation, Pagination]}
                    spaceBetween={16}
                    slidesPerView={1.15}
                    breakpoints={{
                      640: { slidesPerView: 2 },
                      1024: { slidesPerView: 3 },
                    }}
                    pagination={{
                      el: `.${sliderId}-pagination`,
                      clickable: true,
                      bulletClass:
                        "swiper-pagination-bullet !bg-slate-300 !opacity-100",
                      bulletActiveClass:
                        "!bg-[#222133] !w-6 !rounded-full transition-all",
                    }}
                    navigation={{
                      nextEl: `.${sliderId}-next`,
                      prevEl: `.${sliderId}-prev`,
                    }}
                    className="w-full"
                  >
                    {porto.photo.map((photo, photoIdx) => (
                      <SwiperSlide key={photo}>
                        <PhotoTile
                          src={photo}
                          alt={`${porto.title} photo ${photoIdx + 1}`}
                          onClick={() =>
                            openPhotoModal(porto, allPhotos, photo)
                          }
                          className="aspect-[4/3] w-full"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`${sliderId}-pagination static! flex w-auto! gap-1.5`}
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Previous ${porto.title} photo`}
                        className={`${sliderId}-prev inline-flex h-9 w-9 items-center justify-center rounded-full border border-base-border text-[#222133] transition-colors hover:border-[#222133] hover:bg-[#222133] hover:text-white`}
                      >
                        <FaChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Next ${porto.title} photo`}
                        className={`${sliderId}-next inline-flex h-9 w-9 items-center justify-center rounded-full border border-base-border text-[#222133] transition-colors hover:border-[#222133] hover:bg-[#222133] hover:text-white`}
                      >
                        <FaChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : porto.photo.length === 5 && !porto.horizontalImg ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
                  {porto.photo.map((photo, photoIdx) => (
                    <PhotoTile
                      key={photo}
                      src={photo}
                      alt={`${porto.title} photo ${photoIdx + 1}`}
                      onClick={() => openPhotoModal(porto, allPhotos, photo)}
                      className={
                        photoIdx === 0
                          ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto md:h-full"
                          : "aspect-[4/3]"
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {porto.horizontalImg && (
                    <PhotoTile
                      src={porto.horizontalImg}
                      alt={`${porto.title} horizontal feature`}
                      onClick={() =>
                        openPhotoModal(porto, allPhotos, porto.horizontalImg!)
                      }
                      className="aspect-video w-full"
                    />
                  )}
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    {porto.photo.map((photo, photoIdx) => (
                      <PhotoTile
                        key={photo}
                        src={photo}
                        alt={`${porto.title} photo ${photoIdx + 1}`}
                        onClick={() => openPhotoModal(porto, allPhotos, photo)}
                        className="aspect-[4/3]"
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.section>
          );
        })}
      </div>
    </Responsive>
  );
};

export default Sections;
