import { NotFoundPage } from "@/components/NotFoundPage";

export default function BlogNotFound() {
  return (
    <NotFoundPage
      title="This article isn’t available."
      description="It may have moved, or it may no longer be published. Explore our other articles or return to the homepage."
      homeHref="/blog"
      homeLabel="Browse articles"
    />
  );
}
