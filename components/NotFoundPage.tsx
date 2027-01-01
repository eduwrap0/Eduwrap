import Link from "next/link";

type NotFoundPageProps = {
  title: string;
  description: string;
  homeHref?: string;
  homeLabel?: string;
};

export function NotFoundPage({
  title,
  description,
  homeHref = "/",
  homeLabel = "Back to homepage",
}: NotFoundPageProps) {
  return (
    <main className="not-found-page" aria-labelledby="not-found-title">
      <div className="not-found-card">
        <span className="not-found-code" aria-hidden="true">404</span>
        <span className="not-found-eyebrow">Page not found</span>
        <h1 id="not-found-title">{title}</h1>
        <p>{description}</p>
        <Link className="not-found-home-button" href={homeHref}>
          <i className="fa fa-home" aria-hidden="true" />
          {homeLabel}
        </Link>
      </div>
      <span className="not-found-orbit not-found-orbit-one" aria-hidden="true" />
      <span className="not-found-orbit not-found-orbit-two" aria-hidden="true" />
    </main>
  );
}
