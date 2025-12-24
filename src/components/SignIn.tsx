"use client";

import { authClient } from "~/server/auth/client";
import { Button } from "./ui/button";

export default function SignIn() {
  const { data: session, isPending, error } = authClient.useSession();
  return (
    <div className="mt-40 flex grow flex-col items-center">
      Sign In
      <Button onClick={() => authClient.signIn.social({ provider: "google" })}>
        Google
      </Button>
    </div>
  );
}
