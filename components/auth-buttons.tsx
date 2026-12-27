"use client";

import { useRouter } from "next/navigation";
import { GitHubIcon } from "@/components/github-icon";
import { authClient } from "@/lib/auth-client";

export function GitHubSignInButton() {
  return (
    <button
      type="button"
      onClick={() =>
        authClient.signIn.social({
          provider: "github",
          callbackURL: "/",
        })
      }
      className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-zinc-950 px-6 text-sm font-medium text-white transition hover:bg-zinc-800"
    >
      <GitHubIcon className="h-5 w-5" />
      Entrar com GitHub
    </button>
  );
}

export function SignOutButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() =>
        authClient.signOut({
          fetchOptions: {
            onSuccess: () => {
              router.push("/");
              router.refresh();
            },
          },
        })
      }
      className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-300 px-5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100"
    >
      Sair
    </button>
  );
}
