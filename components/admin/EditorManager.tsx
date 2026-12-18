"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { PasswordField } from "@/components/auth/PasswordField";
import type { SafeUser } from "@/types/auth";

export function EditorManager({ initialEditors }: { initialEditors: SafeUser[] }) {
  const [editors, setEditors] = useState(initialEditors);
  const [saving, setSaving] = useState(false);

  async function createEditor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSaving(true);
    try {
      const response = await fetch("/api/admin/editors", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
      const result = await response.json() as { message: string; data?: { editor: SafeUser }; errors?: Record<string, string[]> };
      if (!response.ok || !result.data?.editor) throw new Error(result.errors ? Object.values(result.errors).flat()[0] : result.message);
      setEditors((current) => [result.data!.editor, ...current]);
      formElement.reset();
      toast.success(result.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create editor account.");
    } finally { setSaving(false); }
  }

  async function toggleEditor(editor: SafeUser) {
    try {
      const response = await fetch(`/api/admin/editors/${editor.id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isActive: !editor.isActive }) });
      const result = await response.json() as { message: string; data?: { editor: SafeUser } };
      if (!response.ok || !result.data?.editor) throw new Error(result.message);
      setEditors((current) => current.map((item) => item.id === editor.id ? result.data!.editor : item));
      toast.success(result.message);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to update editor account."); }
  }

  return <div className="editor-management-page">
    <div className="app-page-heading"><div><p className="app-eyebrow">Content access</p><h1>Manage editors</h1><p>Editors can create and manage their own blog posts.</p></div></div>
    <section className="app-card editor-create-card">
      <header><div><span className="dashboard-section-label">New account</span><h2>Create an editor</h2></div></header>
      <form onSubmit={createEditor}>
        <label><span>Full name</span><input className="form-control" name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
        <label><span>Email</span><input className="form-control" name="email" required type="email" maxLength={254} autoComplete="email" /></label>
        <label><span>Password</span><PasswordField className="form-control" name="password" required autoComplete="new-password" /></label>
        <label><span>Confirm password</span><PasswordField className="form-control" name="confirmPassword" required autoComplete="new-password" /></label>
        <p className="editor-create-note">Use at least 8 characters with uppercase, lowercase, a number, and a special character. Share the login details securely with the editor.</p>
        <button className="btn btn-brand" type="submit" disabled={saving}><i className={`fa fa-${saving ? "spinner fa-spin" : "user-plus"}`} /> Create editor</button>
      </form>
    </section>
    <section className="app-card editor-list-card">
      <header><div><span className="dashboard-section-label">Accounts</span><h2>Editors</h2></div><span>{editors.length} account{editors.length === 1 ? "" : "s"}</span></header>
      {editors.length ? <div className="table-responsive"><table className="table app-table align-middle mb-0"><thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr></thead><tbody>{editors.map((editor) => <tr key={editor.id}><td>{editor.name}</td><td>{editor.email}</td><td><span className={`editor-account-status${editor.isActive ? " is-active" : ""}`}>{editor.isActive ? "Active" : "Inactive"}</span></td><td><button type="button" className={`editor-account-action${editor.isActive ? " is-disable" : ""}`} onClick={() => void toggleEditor(editor)}>{editor.isActive ? "Deactivate" : "Activate"}</button></td></tr>)}</tbody></table></div> : <div className="app-empty"><i className="fa fa-pencil-square-o" /><strong>No editor accounts yet</strong><span>Create an account above to grant blog access.</span></div>}
    </section>
  </div>;
}
