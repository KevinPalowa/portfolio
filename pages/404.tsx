import Head from "next/head";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>404 · palowaOS</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="min-h-screen flex items-center justify-center p-6 bg-[var(--os-desktop)] text-[var(--os-cream)]">
        <div className="w-full max-w-sm border-2 border-[var(--os-ink)] bg-[var(--os-window)] text-[var(--os-ink)] p-5 shadow-[6px_6px_0_rgba(27,26,23,0.55)]">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#5f5748]">
            error 404
          </p>
          <h1 className="font-pixel text-2xl font-bold mt-1">file not found</h1>
          <p className="font-mono text-xs mt-2">
            No such window on this desktop.
          </p>
          <Link
            href="/"
            className="inline-block mt-4 border-2 border-[var(--os-ink)] bg-[var(--os-amber)] px-4 py-2 font-mono text-xs shadow-[3px_3px_0_var(--os-ink)]"
          >
            Back to palowaOS
          </Link>
        </div>
      </main>
    </>
  );
}
