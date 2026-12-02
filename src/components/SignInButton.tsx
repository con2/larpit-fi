"use client";

import { signIn } from "next-auth/react";
import { ReactNode } from "react";

/** Signs in with Kompassi and comes back to the current page, or to `redirectTo` if given. */
export default function SignInButton({
  className,
  redirectTo,
  children,
}: {
  className: string;
  redirectTo?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => signIn("kompassi", { redirectTo })}
    >
      {children}
    </button>
  );
}
