import Link from "next/link";
import { Suspense } from "react";
import { headers } from "next/headers";
import { SignOutButton } from "@/components/auth-buttons";
import { auth } from "@/lib/auth";

export default function Home() {
  return (
    <main className="flex min-h-full flex-1 items-center justify-center bg-zinc-50 px-6">
      <section className="w-full max-w-lg rounded-3xl border border-zinc-200 bg-white p-10 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Next.js + Better Auth
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950">
          Hello World
        </h1>
        <Suspense fallback={<p className="mt-6 text-zinc-500">Carregando sessão...</p>}>
          <SessionStatus />
        </Suspense>
      </section>
    </main>
  );
}

async function SessionStatus() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return (
      <div className="mt-6 space-y-6">
        <p className="text-lg text-zinc-700">Você não está logado</p>
        <Link
          href="/login"
          className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-950 px-5 text-sm font-medium text-white transition hover:bg-zinc-800"
        >
          Ir para o login
        </Link>
      </div>
    );
  }

  const label = session.user.email || session.user.name;

  return (
    <div className="mt-6 space-y-6">
      <p className="text-lg text-zinc-700">Logado como {label}</p>
      <SignOutButton />
    </div>
  );
}
