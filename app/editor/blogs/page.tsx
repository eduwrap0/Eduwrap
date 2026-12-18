import type { Metadata } from "next";
import { BlogManager } from "@/components/admin/BlogManager";
import { getBlogCourses } from "@/lib/blogs";
import { connectMongoDB } from "@/lib/mongodb";

export const metadata: Metadata = { title: "Blog Management", robots: { index: false, follow: false } };
export default async function EditorBlogsPage() { await connectMongoDB(); return <BlogManager courses={await getBlogCourses()} basePath="/editor/blogs" canDelete={false} />; }
