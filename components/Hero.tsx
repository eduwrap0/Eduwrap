import Image from "next/image";
import Link from "next/link";
type HeroBreadcrumb = { label: string; href?: string };
type HeroProps = { title: string; text: string; supportingText?: string; compact?: boolean; compactHeight?: number; home?: boolean; showStats?: boolean; showActions?: boolean; breadcrumbs?: HeroBreadcrumb[]; desktopImageAlt?: string; mobileImageAlt?: string; className?: string; actions?: Array<{ label: string; href: string; secondary?: boolean }> };

export function Hero({ title, text, supportingText, compact = false, compactHeight = 400, home = false, showStats = true, showActions = true, breadcrumbs = [], desktopImageAlt, mobileImageAlt, className = "", actions }: HeroProps) {
  const desktopImage = home ? "/assets/images/b1.webp" : "/assets/images/b2.webp";
  const mobileImage = home ? "/assets/images/bm.webp" : "/assets/images/b2.webp";
  const contentClass = home ? "col-lg-6 col-md-12 col-sm-12 hero-content t-cntr" : "col-lg-10 mx-auto hero-content text-center";
  const heroActions = actions || [{ label: "Book Free Demo Class", href: "/contact" }, { label: "View All Courses", href: "/courses", secondary: true }];
  return <section className={`hero hero-has-trust-strip${className ? ` ${className}` : ""}`} style={compact ? { minHeight: compactHeight } : undefined}>
    <Image src={desktopImage} className="hero-img mobile" alt={desktopImageAlt || (home ? "Students learning at Eduwrap computer center in Zirakpur" : "Eduwrap career mentorship programs")} fill priority sizes="100vw" unoptimized />
    <Image src={mobileImage} className="hero-img lapy" alt={mobileImageAlt || (home ? "Students learning at Eduwrap computer center in Zirakpur" : "Eduwrap mentorship programs")} fill priority sizes="100vw" unoptimized />
    <div className="container h-100 pt-5 pb-1 my-2">
      <div className={`row h-100 ${compact ? "align-items-center justify-content-center" : "py-2"}`}><div className={contentClass}>
        {breadcrumbs.length > 0 && <nav className="hero-breadcrumbs" aria-label="Breadcrumb">{breadcrumbs.map((breadcrumb, index) => <span key={`${breadcrumb.label}-${index}`}>{index > 0 && <i className="fa fa-angle-right" aria-hidden="true" />}{breadcrumb.href ? <Link href={breadcrumb.href}>{breadcrumb.label}</Link> : <span aria-current="page">{breadcrumb.label}</span>}</span>)}</nav>}
        <h1 className={`mb-3 text-light fw-bold public-page-title${home ? " home-page-title" : ""}`}>{title}</h1>
        <p className={`${supportingText ? "mb-2" : "mb-4"} text-light fs-5${home ? " fs16 pt-4 fw-bold" : ""}`}>{text}</p>
        {supportingText && <p className="mb-5 text-light small">{supportingText}</p>}
        {showStats && <div className={`d-flex justify-content-center hero-stats hero-shared-stats${home ? " home-hero-stats justify-content-lg-start mb-4" : compact ? " compact-hero-stats" : ""}`} aria-label="Eduwrap training statistics">
          <Stat icon="people_16534299.webp" value="1200+" label="Students" />
          <Stat icon="experience_2303934.webp" value="8+ Years" label="Experience" middle />
          <Stat icon="mark_16151970.webp" value="100% Job" label="Assistance" />
        </div>}
        <div className={`hero-trust-strip${home ? " home-hero-trust-strip" : ""}`} aria-label="Institute certifications and registrations">
          <div className="hero-trust-item"><i className="fa fa-certificate" aria-hidden="true" /><span><strong>ISO 9001:2015</strong><b>Certified</b></span></div>
          <div className="hero-trust-item"><i className="fa fa-university" aria-hidden="true" /><span><strong>Govt. Regd.</strong><b>Institute</b></span></div>
          <div className="hero-trust-item"><i className="fa fa-google" aria-hidden="true" /><span><strong>Google</strong><b>Certified Institute</b></span></div>
        </div>
        {showActions && <div className={`pt-4 hero-actions${home ? " home-hero-actions" : ""}`}>{heroActions.map((action) => <Link key={action.label} href={action.href} className={`btn rounded-3 wdth-100 mt-2 py-2 ${action.secondary ? "btn-outline-light hc" : "btn-light"}`}>{action.label}</Link>)}</div>}
      </div></div>
    </div>
  </section>;
}

function Stat({ icon, value, label, middle = false }: { icon: string; value: string; label: string; middle?: boolean }) { return <div className={middle ? "mx-3 px-3" : ""}><div className="row boxsml"><div className="col-sm-4"><Image src={`/assets/images/icons/${icon}`} alt="" width={40} height={40} /></div><div className="col-sm-8 ptm-6"><strong className="hero-stat-value">{value}</strong><div className="mjntop-5">{label}</div></div></div></div>; }
