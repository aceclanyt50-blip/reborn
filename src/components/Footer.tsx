import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-ink px-4 pb-8 pt-16 text-bone sm:px-6 sm:pt-20 lg:px-10">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-lg font-bold tracking-wide2">{site.brand}</p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">{site.footer.description}</p>
          </div>
          {site.footer.columns.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] tracking-wide2 text-muted">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-xs tracking-wide text-bone transition-opacity hover:opacity-60">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-hairline pt-6 text-[11px] tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{site.footer.legal}</p>
          <p className="tracking-wide2">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
