"use client";

import { signOut } from "next-auth/react";
import { PillButton } from "@/components/pill-button";

export function SignOutButton() {
  return (
    <PillButton onClick={() => signOut({ callbackUrl: "/" })} className="px-6 py-2">
      Sign out
    </PillButton>
  );
}
