import quran from "../../assets/images/quran.jpg";
import hero from "../../assets/images/visimisi/hero.jpeg";
import logo from "../../assets/images/visimisi/logo.png";

import {
    HeroVisiMisi,
    IntroVisiMisi,
    MissionSection,
    QuoteVisiMisi,
    ValueSection,
    VisionCard,
} from "../../components/profile/visimisi";

export default function VisiMisi() {
    return (
        <main className="overflow-hidden bg-slate-50">
            <HeroVisiMisi image={hero} />

            <IntroVisiMisi logo={logo} />

            <VisionCard />

            <ValueSection />

            <MissionSection />

            <QuoteVisiMisi image={quran} />
        </main>
    );
}