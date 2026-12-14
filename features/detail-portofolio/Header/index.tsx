"use client";

import Responsive from "@components/Responsive";
import { Portos } from "@functions/portofolio";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";

interface HeaderProps {
    title?: string;
}

const Header: React.FC<HeaderProps> = ({ title: propTitle }) => {
    const params = useParams();
    const searchParams = useSearchParams();

    const titleParam = (params?.title as string) || searchParams.get("title");
    const title = propTitle || titleParam;
    const portoData = Portos.find(
        (porto) =>
            porto.title.toLowerCase() === title?.toLowerCase() ||
            porto.title === title
    );

    return (
        <Responsive>
            <div className="h-[calc(100dvh-12rem)] md:min-h-[calc(100dvh-5rem-12rem)] w-full flex items-center justify-center relative z-2">
                <div className="absolute top-0 right-0 w-full h-full">
                    {portoData?.photo?.[0] && (
                        <Image
                            src={portoData.photo[0]}
                            alt={portoData.title ?? "Portfolio header"}
                            fill
                            className="object-cover"
                            priority
                        />
                    )}
                </div>

                <div className="absolute inset-0 z-1 pointer-events-none bg-[#000000] opacity-40" />
            </div>
        </Responsive>
    );
};

export default Header;
