import type { Metadata } from "next";
import { BlogEditor } from "@/components/admin/BlogEditor";
import { getBlogCourses } from "@/lib/blogs";
import { connectMongoDB } from "@/lib/mongodb";

export const metadata: Metadata = { title: "Create Blog", robots: { index: false, follow: false } };
export default async function NewEditorBlogPage() { await connectMongoDB(); return <BlogEditor courses={await getBlogCourses()} basePath="/editor/blogs" />; }
