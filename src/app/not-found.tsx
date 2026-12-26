import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60svh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
        Error 404
      </p>
      <h1 className="font-display text-7xl font-extrabold uppercase leading-none sm:text-9xl">
        Not found
      </h1>
      <p className="max-w-md text-muted-foreground">
        Halaman yang lu cari tidak ada atau sudah dipindahkan.
      </p>
      <Link
        href="/"
        className="underline underline-offset-4 decoration-border transition-colors hover:text-brand-strong hover:decoration-brand-strong"
      >
        ← Back home
      </Link>
    </section>
  );
}
