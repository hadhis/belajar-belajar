
import HeroSection from "./components/hero/HeroSection";
import Navbar from "./components/navbar/Navbar";
import SlideShow from "./components/slideshow/SlideShow";
import { useState } from "react";
import Login from "./pages/login";

function App() {
  const [showLogin, setShowLogin] = useState(true);
  const slides = [
    {
      image:
        "src/assets/image/kepsek.jpeg",
      title: "Kepala SMK AL Ikhlas NW",
      description: "penamatan santri 2026",
    },

    {
      image:
        "src/assets/image/masnw.jpeg",
      title: "Lembaga Pontren AL IKHLAS NW",
      description: "MA NW Bagik Payung",
    },
    {
      image:
        "src/assets/image/misnw.jpeg",
      title: "Lembaga Pontren AL IKHLAS NW",
      description: "MI NW Bagik Payung",
    },
    {
      image:
        "src/assets/image/sekjen.jpeg",
      title: "Pontren AL IKHLAS NW",
      description: "Tasyakkuran Penamatan Santri 2026",
    },
    {
      image:
        "src/assets/image/serahIjazah1.jpeg",
      title: "Ketua Pendok Pesantren",
      description: "Penyerahan Ijazah SMK AL IKHLAS NW",
    },
    {
      image:
        "src/assets/image/serahIjazah2.jpeg",
      title: "Ketua Pendok Pesantren",
      description: "Penyerahan Ijazah Santri SMK AL IKHLAS NW 2026",
    },
    {
      image:
        "src/assets/image/siswa1.jpeg",
      title: "Siwa SMK Al Ikhlas NW",
      description: "Penyerahan Ijazah dan Medali Santri",
    },
    {
      image:
        "src/assets/image/waliSantri.jpeg",
      title: "Acara Penamata Santri Santriwati",
      description: "Wali Santri mendampingi santri dan santriwati yang tamat pada tahun ajaran 2025-2026",
    },
  ];
  return (

    <div>
      <Navbar />
      <HeroSection />
      <SlideShow slides={slides} />

      {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
      )}
    </div>
  );
}

export default App;