"use client";

import { authClient } from "~/server/auth/client";
import { Button } from "./ui/button";

export default function SignIn() {
  return (
    <div className="mt-40 flex grow flex-col items-center">
      Sign In
      <Button onClick={() => authClient.signIn.social({ provider: "google" })}>
        Google
      </Button>
    </div>
  );
}
