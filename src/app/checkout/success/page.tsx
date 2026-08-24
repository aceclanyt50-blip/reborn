import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <p className="text-[11px] tracking-wide3 text-muted">ORDER CONFIRMED</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tightest sm:text-3xl">WELCOME TO REBORN.</h1>
      <p className="mt-4 text-sm text-muted">A confirmation has been sent to your email. Every version had to die for this one.</p>
      <Link
        href="/collection/outgrown"
        className="mt-8 inline-block border border-bone/30 px-8 py-4 text-xs tracking-wide2 transition-colors hover:border-bone"
      >
        BACK TO SHOP
      </Link>
    </div>
  );
}
