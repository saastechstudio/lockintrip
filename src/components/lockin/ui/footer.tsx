import Link from "next/link";
import { site } from "@/content/site";

export function LockinFooter() {
  return (
    <footer className="lk-footer">
      <div className="lk-container flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="lk-logo">
            LOCKIN<span>●</span>TRIP
          </p>
          <p className="mt-3 text-sm text-white/40">10 jours pour changer de trajectoire.</p>
          <p className="mt-6 text-sm text-white/50">
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
            {" · "}
            <a href={site.whatsapp.href} className="hover:text-white" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            {" · "}
            <a href={site.social.instagram} className="hover:text-white" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </p>
        </div>
        <nav aria-label="Informations légales" className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/40">
          {site.legal.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
          <span>© {new Date().getFullYear()} {site.name}</span>
        </nav>
      </div>
    </footer>
  );
}
