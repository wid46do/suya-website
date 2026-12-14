import useDictionary from "@functions/dictionary";
import Wrapper from "@components/Wrapper";
import Header from "@features/detail-portofolio/Header";
import { Suspense } from "react";

interface DetailPortfolioPage extends Page {
    searchParams: Promise<{
        title?: string | string[];
    }>;
}

const Home: React.FC<DetailPortfolioPage> = async ({ params, searchParams }) => {
    const { lang } = await params;
    const { title } = (await searchParams) || {};
    const dict = await useDictionary(lang);
    const targetTitle = Array.isArray(title) ? title[0] : title;

    return (
        <Wrapper lang={lang}>
            <Suspense fallback={null}>
                <Header title={targetTitle} />
            </Suspense>
        </Wrapper>
    );
};

export default Home;
