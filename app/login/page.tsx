import { GitHubSignInButton } from "@/components/auth-buttons";

export default function LoginPage() {
  return (
    <main className="flex min-h-full flex-1 items-center justify-center bg-zinc-50 px-6">
      <section className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Demo
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950">
          Entrar
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          Use sua conta GitHub para criar a sessão neste demo.
        </p>
        <div className="mt-8 flex justify-center">
          <GitHubSignInButton />
        </div>
      </section>
    </main>
  );
}
