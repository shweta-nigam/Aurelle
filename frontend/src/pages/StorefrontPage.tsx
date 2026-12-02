import AtelierCraftSection from "../features/storefront/AtelierCraftSection";
import BespokeConsultationCTA from "../features/storefront/BespokeConsultationCTA";
import CategoryShowcase from "../features/storefront/CategoryShowcase";
import JewelleryCatalog from "../features/storefront/JewelleryCatalog";
import LuxuryHero from "../features/storefront/LuxuryHero";

export default function StorefrontPage() {
  return (
    <>
      <LuxuryHero />
      <CategoryShowcase />
      <JewelleryCatalog previewLimit={8} />
      <AtelierCraftSection />
      <BespokeConsultationCTA />
    </>
  );
}
