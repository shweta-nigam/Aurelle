import ShoppingBagDrawer from "../components/cart/ShoppingBagDrawer";
import WishlistDrawer from "../components/cart/WishlistDrawer";
import ProductQuickViewModal from "../components/jewellery/ProductQuickViewModal";
import StoreFooter from "../components/layout/StoreFooter";
import StoreNavbar from "../components/layout/StoreNavbar";
import AtelierCraftSection from "../features/storefront/AtelierCraftSection";
import BespokeConsultationCTA from "../features/storefront/BespokeConsultationCTA";
import CategoryShowcase from "../features/storefront/CategoryShowcase";
import JewelleryCatalog from "../features/storefront/JewelleryCatalog";
import LuxuryHero from "../features/storefront/LuxuryHero";
import { useStore } from "../hooks/useStore";

export default function StorefrontPage() {
  const { toastMessage } = useStore();

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}>
      <StoreNavbar />

      <main>
        <LuxuryHero />
        <CategoryShowcase />
        <JewelleryCatalog />
        <AtelierCraftSection />
        <BespokeConsultationCTA />
      </main>

      <StoreFooter />

      <ProductQuickViewModal />
      <ShoppingBagDrawer />
      <WishlistDrawer />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full px-5 py-3 text-xs font-semibold shadow-xl"
          style={{
            border: "1.5px solid var(--gold-border-strong)",
            background: "var(--bg-surface)",
            color: "var(--text-primary)",
            boxShadow: "0 14px 32px var(--gold-glow)",
          }}
        >
          <span style={{ color: "var(--gold-text)" }}>✦</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
