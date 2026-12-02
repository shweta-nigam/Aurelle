import { useStore } from "../hooks/useStore";

export default function NotFoundPage() {
  const { navigateTo } = useStore();

  return (
    <div
      className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-16 text-center"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <div className="gold-card-frame max-w-md rounded-3xl p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--gold-text)" }}>
          ✦ Aurelle Maison
        </p>
        <h1 className="font-display mt-3 text-5xl font-semibold">404</h1>
        <p className="mt-3 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
          The gallery page you are looking for could not be found. Return to our fine jewellery boutique to explore our latest treasures.
        </p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("/");
          }}
          className="mt-6 inline-block rounded-full px-6 py-3 text-xs font-semibold text-white"
          style={{ background: "var(--accent-primary)" }}
        >
          Return to Boutique
        </a>
      </div>
    </div>
  );
}
