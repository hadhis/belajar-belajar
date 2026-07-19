import {
    HeroSejarah,
    InfoSejarah,
    QuoteSejarah,
    TimelineSejarah,
} from "../../components/profile/sejarah";

export default function Sejarah() {
    return (
        <main className="overflow-hidden bg-slate-50">
            <HeroSejarah />
            <InfoSejarah />
            <TimelineSejarah />
            <QuoteSejarah />
        </main>
    );
}