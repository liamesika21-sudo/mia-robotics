import type { Metadata } from "next";
import { getDict } from "@/content";
import { site } from "@/content/site";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { Title } from "@/components/ui";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const meta = pageMetadata((isLocale(lang) ? lang : "en") as Locale, "privacy");
  // Not indexed and not linked until the client approves the text (site.privacyApproved).
  return site.privacyApproved ? meta : { ...meta, robots: { index: false, follow: false } };
}

export default async function PrivacyPage({ params }: Props) {
  const { lang } = await params;
  const t = getDict((isLocale(lang) ? lang : "en") as Locale).privacy;
  return (
    <section className="section section--light legal" aria-labelledby="privacy-title">
      <div className="container legal__inner">
        <Title as="h1" lines={t.title} accentFrom={t.accentFrom} id="privacy-title" />
        <p className="legal__updated">{t.updated}</p>
        <p className="lead">{t.intro}</p>
        {t.sections.map((s) => (
          <section key={s.h} className="legal__section">
            <h2>{s.h}</h2>
            {s.p.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
