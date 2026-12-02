export default function NotFoundPage() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-5 text-center"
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
          className="mt-6 inline-block rounded-full px-6 py-3 text-xs font-semibold text-white"
          style={{ background: "var(--accent-primary)" }}
        >
          Return to Boutique
        </a>
      </div>
    </div>
  );
}
