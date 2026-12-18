import type { NextRequest } from "next/server";
import { z } from "zod";
import { apiError, apiSuccess, validationError } from "@/lib/api-response";
import { authorizeApi, hasValidRequestOrigin } from "@/lib/auth";
import { connectMongoDB } from "@/lib/mongodb";
import { auditSecurityEvent } from "@/lib/security-audit";
import { objectIdSchema } from "@/lib/validators/auth";
import { User, toSafeUser } from "@/models/User";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!hasValidRequestOrigin(request)) return apiError("Invalid request origin", 403);
  const auth = await authorizeApi(request, "admin");
  if (!auth.ok) return auth.response;
  const id = objectIdSchema.safeParse((await params).id);
  if (!id.success) return validationError(id.error);
  let body: unknown;
  try { body = await request.json(); } catch { return apiError("Invalid request", 400); }
  const parsed = z.object({ isActive: z.boolean() }).strict().safeParse(body);
  if (!parsed.success) return validationError(parsed.error);
  await connectMongoDB();
  const editor = await User.findOneAndUpdate({ _id: id.data, role: "editor" }, { $set: { isActive: parsed.data.isActive } }, { returnDocument: "after" });
  if (!editor) return apiError("Editor account not found", 404);
  auditSecurityEvent(parsed.data.isActive ? "editor_activated" : "editor_deactivated", auth.user._id.toString(), editor._id.toString());
  return apiSuccess(`Editor ${parsed.data.isActive ? "activated" : "deactivated"}`, { editor: toSafeUser(editor) });
}
