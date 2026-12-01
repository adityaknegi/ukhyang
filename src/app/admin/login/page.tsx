import type { Metadata } from "next";
import { AdminForm } from "@/components/admin/AdminForm";
import { TextField } from "@/components/admin/fields";
import { login } from "../actions";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4 py-12">
      <h1 className="font-display text-3xl text-pine-deep">Ukhyang admin</h1>
      <p className="mt-1 mb-6 text-sm text-muted">Sign in to manage the site.</p>
      <div className="rounded-xl border border-line bg-paper p-5">
        <AdminForm action={login} submitLabel="Sign in">
          <TextField name="email" label="Email" type="email" autoComplete="username" required />
          <TextField
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            required
          />
        </AdminForm>
      </div>
    </main>
  );
}
