import ShoppingBagDrawer from "./components/cart/ShoppingBagDrawer";
import WishlistDrawer from "./components/cart/WishlistDrawer";
import ProductQuickViewModal from "./components/jewellery/ProductQuickViewModal";
import StoreFooter from "./components/layout/StoreFooter";
import StoreNavbar from "./components/layout/StoreNavbar";
import { useStore } from "./hooks/useStore";
import AtelierPage from "./pages/AtelierPage";
import BespokePage from "./pages/BespokePage";
import BoutiquePage from "./pages/BoutiquePage";
import CollectionsPage from "./pages/CollectionsPage";
import NotFoundPage from "./pages/NotFoundPage";
import StorefrontPage from "./pages/StorefrontPage";

export default function App() {
  const { currentRoute, toastMessage } = useStore();

  const renderPage = () => {
    switch (currentRoute) {
      case "/":
        return <StorefrontPage />;
      case "/collections":
        return <CollectionsPage />;
      case "/boutique":
        return <BoutiquePage />;
      case "/atelier":
        return <AtelierPage />;
      case "/bespoke":
        return <BespokePage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <StoreNavbar />

      <main className="flex-1">{renderPage()}</main>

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
