import type { Metadata } from "next";
import { EditorManager } from "@/components/admin/EditorManager";
import { connectMongoDB } from "@/lib/mongodb";
import { User, toSafeUser } from "@/models/User";

export const metadata: Metadata = { title: "Manage Editors", robots: { index: false, follow: false } };

export default async function EditorsPage() {
  await connectMongoDB();
  const editors = await User.find({ role: "editor" }).sort({ createdAt: -1 });
  return <EditorManager initialEditors={editors.map(toSafeUser)} />;
}
