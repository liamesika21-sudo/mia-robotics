import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content";
import { Logo } from "./ui";
import { site } from "@/content/site";

export default function Footer({ locale, t, nav }: { locale: Locale; t: Dict["footer"]; nav: Dict["nav"] }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <Logo />
          <p>{t.tagline}</p>
        </div>
        <div className="site-footer__cols">
          <div>
            <h2 className="site-footer__h">{t.navigate}</h2>
            <ul>
              <li><Link href={href(locale, "home")}>{nav.home}</Link></li>
              {site.platformPublic && <li><Link href={href(locale, "platform")}>{nav.platform}</Link></li>}
              <li><Link href={href(locale, "company")}>{nav.company}</Link></li>
              <li><Link href={href(locale, "contact")}>{nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="site-footer__h">{t.connect}</h2>
            <ul>
              <li><Link href={href(locale, "contact", "request=datasheet")}>{t.datasheet}</Link></li>
              {site.privacyApproved && <li><Link href={href(locale, "privacy")}>{t.privacy}</Link></li>}
            </ul>
          </div>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>© {year} {t.rights}</p>
      </div>
    </footer>
  );
}
