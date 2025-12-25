"use client";

import { useRouter } from "next/navigation";

import { authClient } from "~/server/auth/client";
import { Button } from "./ui/button";
import ThemeToggle from "./ui/theme-toggle";

export default function SideNav() {
  const { data: session } = authClient.useSession();
  const router = useRouter();

  return (
    <nav className="flex min-w-50 flex-col items-center bg-zinc-500 p-3">
      <h3>Branding</h3>
      <div className="flex grow flex-col items-center">
        {/* main nav section */}
      </div>
      <div className="flex flex-col items-center gap-2">
        {/* trailing nav section */}
        {session?.user && <div className="mb-2">Hi, {session.user.name}</div>}
        <Button
          onClick={async () => {
            await authClient.signOut();
            router.refresh();
          }}
        >
          Sign out
        </Button>
        <ThemeToggle />
      </div>
    </nav>
  );
}
