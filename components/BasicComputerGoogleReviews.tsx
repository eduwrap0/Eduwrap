"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";

export type GoogleCourseReview = { name: string; profile: string; text: string };

const reviews: GoogleCourseReview[] = [
  {
    name: "Sapna Gaur",
    profile: "https://www.google.com/maps/contrib/110818524814185120529/reviews?hl=en-IN",
    text: "Maine yahan basic computer kiya. If you're looking for a computer institute in Zirakpur, ye acha option hai. MS Word, Excel, PowerPoint aur typing sab step by step sikhaya, aur trainers kaafi patient hai. Fees reasonable hai or timing flexible hai. For beginners, it's a good computer centre in Zirakpur, and honestly one of the best computer course in Zirakpur for basics. Ab mera confidence pehle se better hai.",
  },
  {
    name: "Mohaninderpal Singh",
    profile: "https://www.google.com/maps/contrib/101206382084839259401/reviews?hl=en-IN",
    text: "Learning Basic Computer Course at Edwrap has been a good experience for me, as here I am getting to learn basic computer knowledge along with practical skills step-by-step. Topics like MS Word, Excel, Advanced Excel, PowerPoint, typing and Gmail are taught here in a practical way. Edwrap is a good place for anyone looking for computer courses.",
  },
  {
    name: "Sahid Khan",
    profile: "https://www.google.com/maps/contrib/116028055952473544240/reviews?hl=en-IN",
    text: "I am currently pursuing a basic computer course at Eduwrap Computer Training Institute. My learning experience so far has been very good. Teachers explain every topic in simple language and focus on practical exercises. The faculty is supportive and patiently clears doubts. Overall, my experience so far has been very good. If anyone is considering joining a computer institute in Zirakpur, I would definitely recommend Eduwrap.",
  },
  {
    name: "Piyush Manocha",
    profile: "https://www.google.com/maps/contrib/104632360710810519466/reviews?hl=en-IN",
    text: "My name is Piyush, and I am pursuing a basic computer course at Eduwrap Computer Training Institute. So far, my experience has been very good, and I am able to understand all the topics clearly. The teachers are very helpful and clear up all my doubts. So far, I have covered topics like MS Word, Excel, PowerPoint, and email, and have gained a lot of practical knowledge. If anyone is looking for a good computer training center in Zirakpur, I would definitely recommend Eduwrap.",
  },
];

export function GoogleReviewsSection({ title, reviews, showTitle = true }: { title: string; reviews: GoogleCourseReview[]; showTitle?: boolean }) {
  const [page, setPage] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 575px)");
    const updateVisibleCount = () => setVisibleCount(query.matches ? 1 : 2);
    updateVisibleCount();
    query.addEventListener("change", updateVisibleCount);
    return () => query.removeEventListener("change", updateVisibleCount);
  }, []);

  useEffect(() => setPage(0), [visibleCount]);

  const visibleReviews = reviews.slice(page * visibleCount, page * visibleCount + visibleCount);
  const pageCount = Math.ceil(reviews.length / visibleCount);
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 45) return;
    setPage((current) => (current + (distance < 0 ? 1 : -1) + pageCount) % pageCount);
  };

  return (
    <section className="google-reviews-section" aria-labelledby="basic-google-reviews-title">
      <div className="container">
        <header className="google-reviews-heading text-center">
          <span className="google-reviews-eyebrow">Google Reviews</span>
          {showTitle && <h2 id="basic-google-reviews-title">{title}</h2>}
          <p>Experiences shared by Eduwrap students on Google.</p>
        </header>
        <div className="google-reviews-grid" aria-live="polite" onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStartX.current = null; }}>
          {visibleReviews.map((review) => (
            <article className="google-review-card" key={review.name}>
              <div className="google-review-topline"><span className="google-review-g" aria-label="Google">G</span><span className="google-review-stars" aria-label="5 out of 5 stars">★★★★★</span><span className="google-review-source">Google review</span></div>
              <p className="google-review-text">{review.text}</p>
              <a className="google-review-author" href={review.profile} target="_blank" rel="noopener noreferrer">{review.name}<span>Google reviewer</span></a>
            </article>
          ))}
        </div>
        <div className="google-reviews-controls" aria-label="Review slides">
          {Array.from({ length: pageCount }, (_, index) => <button key={index} type="button" className={index === page ? "is-active" : ""} aria-label={`Show review group ${index + 1}`} aria-current={index === page ? "true" : undefined} onClick={() => setPage(index)} />)}
        </div>
      </div>
    </section>
  );
}

export function BasicComputerGoogleReviews() {
  return <GoogleReviewsSection title="What Students Say About Our Basic Computer Course" reviews={reviews} />;
}
