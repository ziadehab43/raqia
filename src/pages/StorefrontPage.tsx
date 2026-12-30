import React, { useState } from 'react';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Navbar } from '../components/Navbar';
import { SearchModal } from '../components/SearchModal';
import { HeroSection } from '../components/HeroSection';
import { ValuePropsStrip } from '../components/ValuePropsStrip';
import { ProductCatalog } from '../components/ProductCatalog';
import { QuickViewModal } from '../components/QuickViewModal';
import { CartDrawer } from '../components/CartDrawer';
import { ReviewsSection } from '../components/ReviewsSection';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { ToastNotification } from '../components/ToastNotification';
import type { ColorId, Product } from '../types';

export const StorefrontPage: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    color?: ColorId;
  }>({ product: null });

  const handleOpenQuickView = (product: Product, color?: ColorId) => {
    setQuickViewState({ product, color });
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#3D3532]">
      <AnnouncementBar />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main>
        <HeroSection />
        <ValuePropsStrip />
        <ProductCatalog onQuickView={handleOpenQuickView} />
        <ReviewsSection />
        <FaqSection />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => handleOpenQuickView(product, product.colors[0])}
      />

      <QuickViewModal
        product={quickViewState.product}
        initialColor={quickViewState.color}
        onClose={() => setQuickViewState({ product: null })}
      />

      <CartDrawer />
      <ToastNotification />
    </div>
  );
};
