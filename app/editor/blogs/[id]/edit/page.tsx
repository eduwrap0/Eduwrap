import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogEditor } from "@/components/admin/BlogEditor";
import { getCurrentUser } from "@/lib/auth";
import { findHydratedBlogById, getBlogCourses } from "@/lib/blogs";
import { connectMongoDB } from "@/lib/mongodb";
import { objectIdSchema } from "@/lib/validators/auth";

export const metadata: Metadata = { title: "Edit Blog", robots: { index: false, follow: false } };
export default async function EditEditorBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "editor") notFound();
  const id = objectIdSchema.safeParse((await params).id);
  if (!id.success) notFound();
  await connectMongoDB();
  const [blog, courses] = await Promise.all([findHydratedBlogById(id.data), getBlogCourses()]);
  if (!blog || blog.author.id !== user._id.toString()) notFound();
  return <BlogEditor blog={blog} courses={courses} basePath="/editor/blogs" />;
}
