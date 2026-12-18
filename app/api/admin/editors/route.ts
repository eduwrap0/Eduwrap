import bcrypt from "bcryptjs";
import type { NextRequest } from "next/server";
import { apiError, apiSuccess, validationError } from "@/lib/api-response";
import { authorizeApi, hasValidRequestOrigin } from "@/lib/auth";
import { connectMongoDB } from "@/lib/mongodb";
import { auditSecurityEvent } from "@/lib/security-audit";
import { createEditorSchema } from "@/lib/validators/auth";
import { User, toSafeUser } from "@/models/User";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const auth = await authorizeApi(request, "admin");
  if (!auth.ok) return auth.response;
  await connectMongoDB();
  const editors = await User.find({ role: "editor" }).sort({ createdAt: -1 });
  return apiSuccess("Editors retrieved", { editors: editors.map(toSafeUser) });
}

export async function POST(request: NextRequest) {
  if (!hasValidRequestOrigin(request)) return apiError("Invalid request origin", 403);
  const auth = await authorizeApi(request, "admin");
  if (!auth.ok) return auth.response;
  let body: unknown;
  try { body = await request.json(); } catch { return apiError("Invalid request", 400); }
  const parsed = createEditorSchema.safeParse(body);
  if (!parsed.success) return validationError(parsed.error);
  try {
    await connectMongoDB();
    const editor = await User.create({ name: parsed.data.name, email: parsed.data.email, password: await bcrypt.hash(parsed.data.password, 12), role: "editor", isActive: true, createdBy: auth.user._id });
    auditSecurityEvent("editor_created", auth.user._id.toString(), editor._id.toString());
    return apiSuccess("Editor account created", { editor: toSafeUser(editor) }, 201);
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) return apiError("An account with that email already exists", 409);
    return apiError("Unable to create editor account", 500);
  }
}
