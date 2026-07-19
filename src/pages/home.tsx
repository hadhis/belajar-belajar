import HeroSection from "../components/home/HeroSection";
import WelcomeSection from "../components/home/WelcomeSection";
import QuickMenu from "../components/home/QuickMenu";
import ProgramSection from "../components/home/ProgramSection";
import EducationUnitSection from "../components/home/EducationUnitSection";
import LatestNewsSection from "../components/home/LatestNewsSection";
import AchievementSection from "../components/home/AchievementSection";
import AgendaSection from "../components/home/AgendaSection";
import GalleryPreviewSection from "../components/home/GalleryPreviewSection";
import TestimonialSection from "../components/home/TestimonialSection";
import VideoSection from "../components/home/VideoSection";

export default function Home() {
    return (
        <main className="overflow-hidden bg-slate-50">
            {/* Hero utama */}
            <HeroSection />

            {/* Menu cepat */}
            <QuickMenu />

            {/* Sambutan yayasan */}
            <WelcomeSection />

            {/* Program unggulan */}
            <ProgramSection />

            {/* Unit pendidikan */}
            <EducationUnitSection />

            {/* Berita terbaru */}
            <LatestNewsSection />

            {/* Agenda kegiatan */}
            <AgendaSection />

            {/* Prestasi */}
            <AchievementSection />

            {/* Galeri */}
            <GalleryPreviewSection />

            {/* Video profil */}
            <VideoSection />

            {/* Testimoni */}
            <TestimonialSection />
        </main>
    );
}