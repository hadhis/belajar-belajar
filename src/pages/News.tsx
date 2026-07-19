import NewsHero from "../components/news/NewsHero";
import NewsGrid from "../components/news/NewsGrid";
import { newsData } from "../data/newsData";

export default function News() {
    return (
        <main className="overflow-hidden bg-white">
            <NewsHero />

            <div className="px-4 sm:px-6 lg:px-8">
                <NewsGrid news={newsData} />
            </div>
        </main>
    );
}
