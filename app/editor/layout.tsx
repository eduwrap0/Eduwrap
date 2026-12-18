import { AppShell } from "@/components/auth/AppShell";
import { requirePageRole } from "@/lib/auth";
import { toSafeUser } from "@/models/User";

export default async function EditorLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePageRole("editor");
  return <AppShell user={toSafeUser(user)}>{children}</AppShell>;
}
