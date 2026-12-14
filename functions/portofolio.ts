export type PortfolioCategory = "Residential" | "Commercial" | "Hospitality";

export interface PortfolioItem {
  title: string;
  category: PortfolioCategory;
  verticalImg?: string | null;
  horizontalImg?: string | null;
  video?: string;
  photo: string[];
}

export const getPortfolioId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getYouTubeId = (url?: string): string | null => {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] ?? null;
};

export const getYouTubeEmbedUrl = (url: string, autoplay = false): string => {
  const cleanUrl = url.replace(/&amp;/g, "&");
  if (!autoplay) return cleanUrl;

  const separator = cleanUrl.includes("?") ? "&" : "?";
  return cleanUrl.includes("autoplay=")
    ? cleanUrl.replace(/autoplay=[01]/, "autoplay=1")
    : `${cleanUrl}${separator}autoplay=1&rel=0`;
};

export const getYouTubeThumbnailUrl = (url?: string): string | null => {
  const id = getYouTubeId(url);
  return id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : null;
};

export const Portos: PortfolioItem[] = [
    {
        title: "36ASatu",
        category: "Residential",
        verticalImg: null,
        horizontalImg: null,
        photo: [
            "/images/36ASatu/1.jpg",
            "/images/36ASatu/2.jpg",
            "/images/36ASatu/3.jpg",
            "/images/36ASatu/4.jpg",
            "/images/36ASatu/5.jpg",
        ],
    },
    {
        title: "ES House",
        category: "Residential",
        verticalImg: null,
        horizontalImg: null,
        photo: [
            "/images/ES_House/1.jpg",
            "/images/ES_House/2.jpg",
            "/images/ES_House/3.jpg",
            "/images/ES_House/4.jpg",
            "/images/ES_House/5.jpg",
            "/images/ES_House/6.jpg",
            "/images/ES_House/7.jpg",
            "/images/ES_House/8.jpg",
            "/images/ES_House/9.jpg",
        ],
    },
    {
        title: "JK House",
        category: "Residential",
        verticalImg: null,
        horizontalImg: null,
        photo: [
            "/images/JK_House/1.jpg",
            "/images/JK_House/2.jpg",
            "/images/JK_House/3.jpg",
            "/images/JK_House/4.jpg",
            "/images/JK_House/5.jpg",
            "/images/JK_House/6.jpg",
        ],
    },
    {
        title: "Office",
        category: "Commercial",
        verticalImg: null,
        horizontalImg: null,
        video: "https://www.youtube.com/embed/NdLhlDW-avQ?si=LTJH1NsbTOjxckW-",
        photo: [
            "/images/Office/1.jpg",
            "/images/Office/2.jpg",
            "/images/Office/3.jpg",
            "/images/Office/4.jpg",
            "/images/Office/5.jpg",
            "/images/Office/6.jpg",
        ],
    },
    {
        title: "Paviliun Taman Dayu",
        category: "Hospitality",
        verticalImg: "/images/Paviliun_Taman_Dayu/5.png",
        horizontalImg: null,
        photo: [
            "/images/Paviliun_Taman_Dayu/1.jpg",
            "/images/Paviliun_Taman_Dayu/2.jpg",
            "/images/Paviliun_Taman_Dayu/3.jpg",
            "/images/Paviliun_Taman_Dayu/4.jpg",
        ],
    },
    {
        title: "T House",
        category: "Residential",
        verticalImg: null,
        horizontalImg: null,
        video:
            "https://www.youtube.com/embed/9gkHNjvrUwY?si=4aSXpDAVQoetd4Us&controls=0",
        photo: [
            "/images/T_House/1.jpg",
            "/images/T_House/2.jpg",
            "/images/T_House/3.jpg",
        ],
    },
    {
        title: "Villa Bromo Taman Dayu",
        category: "Hospitality",
        verticalImg: "/images/Villa_Bromo_Taman_Dayu/5.png",
        horizontalImg: null,
        photo: [
            "/images/Villa_Bromo_Taman_Dayu/1.jpg",
            "/images/Villa_Bromo_Taman_Dayu/2.jpg",
            "/images/Villa_Bromo_Taman_Dayu/3.jpg",
            "/images/Villa_Bromo_Taman_Dayu/4.jpg",
        ],
    },
    {
        title: "Villa Trawas",
        category: "Hospitality",
        verticalImg: null,
        horizontalImg: null,
        photo: [
            "/images/Villa_Trawas/1.jpg",
            "/images/Villa_Trawas/2.jpg",
            "/images/Villa_Trawas/3.jpg",
            "/images/Villa_Trawas/4.jpg",
            "/images/Villa_Trawas/5.jpg",
            "/images/Villa_Trawas/6.jpg",
        ],
    },
    {
        title: "W House",
        category: "Residential",
        verticalImg: null,
        horizontalImg: null,
        video: "https://www.youtube.com/embed/GKkR1JMVa94?si=mvB_tCdxxAfrCEP-",
        photo: [
            "/images/W_House/2.png",
            "/images/W_House/3.png",
            "/images/W_House/4.png",
            "/images/W_House/5.png",
            "/images/W_House/6.png",
            "/images/W_House/7.png",
        ],
    },
    {
        title: "WV House",
        category: "Residential",
        verticalImg: "/images/WV_House/5.png",
        horizontalImg: null,
        photo: [
            "/images/WV_House/1.jpg",
            "/images/WV_House/2.jpg",
            "/images/WV_House/3.jpg",
            "/images/WV_House/4.jpg",
        ],
    },
];