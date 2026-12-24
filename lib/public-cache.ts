import "server-only";
import { revalidateTag } from "next/cache";

export const PUBLIC_HOMEPAGE_TAG = "public-homepage";
export const PUBLIC_BLOGS_TAG = "public-blogs";
export const PUBLIC_SEO_TAG = "public-seo";

export function revalidatePublicHomepage() {
  revalidateTag(PUBLIC_HOMEPAGE_TAG, { expire: 0 });
}

export function revalidatePublicBlogs() {
  revalidateTag(PUBLIC_BLOGS_TAG, { expire: 0 });
}

export function revalidatePublicSeo() {
  revalidateTag(PUBLIC_SEO_TAG, { expire: 0 });
}
