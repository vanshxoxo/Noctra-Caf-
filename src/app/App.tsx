import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { LoyaltyProvider } from './context/LoyaltyContext';
import SmoothScroll from './components/SmoothScroll';
import AmbientEffects from './components/AmbientEffects';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Story from './components/Story';
import InteractiveMenu from './components/InteractiveMenu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Reservations from './components/Reservations';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import TableOrdering from './components/TableOrdering';
import DrinkRecommender from './components/DrinkRecommender';
import MusicPlayer from './components/MusicPlayer';
import LoyaltyBadge from './components/LoyaltyBadge';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <CartProvider>
        <LoyaltyProvider>
      <SmoothScroll>
        <AmbientEffects />
        <div className="w-full min-h-screen bg-[#FAF6F1]">
          <Navigation />

        <main>
          <section id="home">
            <Hero />
          </section>

          <section id="story">
            <Story />
          </section>

          <section id="menu">
            <InteractiveMenu />
          </section>

          <section id="gallery">
            <Gallery />
          </section>

          <Reviews />

          <Reservations />
        </main>

        <Footer />

        {/* Floating Features */}
        <AIChatbot />
        <TableOrdering />
        <DrinkRecommender />
        <MusicPlayer />
        <LoyaltyBadge />
        <AdminDashboard />
        </div>
      </SmoothScroll>
        </LoyaltyProvider>
      </CartProvider>
    </>
  );
}