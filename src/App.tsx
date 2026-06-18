
import HeroSection from "./components/hero/HeroSection";
import Navbar from "./components/navbar/Navbar";
import Programs from "./pages/Programs";
import Gallery from "./pages/Gallery"
import Footer from "./pages/Footer";
import News from "./pages/News";
import MainLayout from "./layouts/MainLayout";


function App() {

  return (

    <div>
      <Navbar />
      <HeroSection />
      <MainLayout />
      <News />
      <Programs />
      <Gallery />
      <Footer />

    </div>
  );
}

export default App;