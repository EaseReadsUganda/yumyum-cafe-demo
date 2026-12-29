import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PauseSection } from './components/PauseSection';
import { CoffeeMenuSection } from './components/CoffeeMenuSection';
import { ComfortSection } from './components/ComfortSection';
import { ShopBeansSection } from './components/ShopBeansSection';
import { ProcessSection } from './components/ProcessSection';
import { GalleryAndReviews } from './components/GalleryAndReviews';
import { FooterCtaSection } from './components/FooterCtaSection';
import { MenuDetailModal } from './components/InteractiveModals';
import type { MenuFavourite } from './data/yycData';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<MenuFavourite | null>(null);

  return (
    <div className="min-h-screen bg-[#F3EFE0] text-[#1C2420] overflow-x-clip">
      <Navbar />

      <main>
        <HeroSection />
        <PauseSection />
        <CoffeeMenuSection onSelectItem={setSelectedItem} />
        <ComfortSection />
        <ShopBeansSection />
        <ProcessSection />
        <GalleryAndReviews />
      </main>

      <FooterCtaSection />

      <MenuDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
