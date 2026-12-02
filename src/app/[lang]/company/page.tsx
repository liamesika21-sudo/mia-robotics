import type { Metadata } from "next";
import Image from "next/image";
import { getDict } from "@/content";
import { site } from "@/content/site";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import { Button, DynamicsLogo, Logo, Title } from "@/components/ui";
import { TeamGrid } from "@/components/sections";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata((isLocale(lang) ? lang : "en") as Locale, "company");
}

export default async function CompanyPage({ params }: Props) {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "en") as Locale;
  const t = getDict(locale);
  const C = t.company;
  // Investor enquiries go through the form and are delivered to investor relations (see api/contact).
  const investorHref = href(locale, "contact", "request=investors");

  return (
    <>
      <section className="section section--black c-hero" aria-labelledby="c-hero-title">
        <span className="final__lines" aria-hidden="true" />
        <div className="container c-hero__inner">
          <div className="c-hero__main">
            <p className="kicker c-hero__kicker">{C.hero.kicker}</p>
            <Title as="h1" lines={C.hero.title} accentFrom={C.hero.accentFrom} className="display--hero" id="c-hero-title" />
            <p className="lead c-hero__lead">{C.hero.lead}</p>
            <div className="c-hero__group">
              <DynamicsLogo />
              <span>{C.hero.groupLine}</span>
            </div>
          </div>
          <dl className="c-hero__facts">
            {C.hero.facts.map((f, i) => (
              <div key={f.k} className="c-hero__fact">
                <dt>
                  <span>0{i + 1}</span>
                  {f.k}
                </dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--light about" aria-labelledby="about-title">
        <div className="container about__grid">
          <Reveal className="about__copy">
            <Title lines={C.about.title} accentFrom={C.about.accentFrom} id="about-title" />
            <p className="lead lead--rule">{C.about.body[0]}</p>
            <p className="body-l">{C.about.body[1]}</p>
          </Reveal>
          <Reveal className="about__img" delay={120}>
            <Image src="/images/r4x4-field-side.webp" alt={C.about.imageAlt} width={1920} height={1080} sizes="(max-width: 900px) 100vw, 55vw" />
          </Reveal>
        </div>
      </section>

      <section className="section section--black group" aria-labelledby="group-title">
        <div className="container">
          <Reveal>
            <Title lines={C.group.title} accentFrom={C.group.accentFrom} id="group-title" />
          </Reveal>
          <Reveal className="lockup" delay={100}>
            <div className="lockup__item">
              <span className="lockup__role">{C.group.parentRole}</span>
              <DynamicsLogo />
            </div>
            <span className="lockup__divider" aria-hidden="true" />
            <div className="lockup__item">
              <span className="lockup__role lockup__role--accent">{C.group.childRole}</span>
              <Logo />
            </div>
            <p className="lockup__body">{C.group.body}</p>
          </Reveal>
        </div>
      </section>

      <TeamGrid t={C.team} locale={locale} />

      <section className={`section ${site.teamApproved ? "section--black" : "section--light"} investors`} aria-labelledby="inv-title">
        <div className="container investors__inner">
          <Reveal>
            <Title lines={C.investors.title} accentFrom={C.investors.accentFrom} id="inv-title" />
          </Reveal>
          <Reveal className="investors__side" delay={120}>
            <p className="lead">{C.investors.body}</p>
            <Button href={investorHref} variant="ghost">
              {C.investors.cta}
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
