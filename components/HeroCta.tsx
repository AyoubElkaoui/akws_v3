import Link from 'next/link';
import { BRAND } from '@/lib/data';

/** Contact boven de vouw: één knop naar het formulier en het telefoonnummer, op elke landingspagina gelijk. */
export function HeroCta({ secundair }: { secundair?: { href: string; label: string } }) {
  const tel = BRAND.phone.replace(/ — /g, ' ');
  return (
    <div className="hero-cta">
      <Link href="/contact" className="btn btn-primary">
        Plan een gratis kennismaking <span className="arrow">→</span>
      </Link>
      <a href={`tel:${BRAND.phoneRaw}`} className="btn btn-ghost" aria-label={`Bel ${tel}`}>
        Bel {tel}
      </a>
      {secundair && (
        <Link href={secundair.href} className="hero-cta-link">{secundair.label}</Link>
      )}
    </div>
  );
}
