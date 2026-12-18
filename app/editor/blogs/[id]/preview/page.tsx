import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { getCurrentUser } from "@/lib/auth";
import { findHydratedBlogById } from "@/lib/blogs";
import { connectMongoDB } from "@/lib/mongodb";
import { objectIdSchema } from "@/lib/validators/auth";

export const metadata: Metadata = { title: "Secure Blog Preview", robots: { index: false, follow: false, nocache: true } };
export default async function EditorBlogPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "editor") notFound();
  const id = objectIdSchema.safeParse((await params).id);
  if (!id.success) notFound();
  await connectMongoDB();
  const blog = await findHydratedBlogById(id.data);
  if (!blog || blog.author.id !== user._id.toString()) notFound();
  return <BlogArticle blog={blog} preview editHref={`/editor/blogs/${blog.id}/edit`} />;
}
