import type { Metadata } from "next";
import Link from "next/link";

import SignInButton from "@/components/SignInButton";
import HeroMessage, { heroActionClasses } from "@/components/ui/HeroMessage";
import { kompassiEmailVerificationUrl } from "@/config";
import { getTranslations } from "@/translations";

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: getTranslations(locale).SignInErrorPage.eyebrow,
    robots: { index: false },
  };
}

/**
 * Where Auth.js sends a sign-in that failed (`pages.error` in `src/auth.ts`). The only thing
 * that denies access is the `signIn` callback, which requires a verified email in Kompassi.
 */
export default async function SignInErrorPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { error } = await searchParams;
  const translations = getTranslations(locale);
  const t = translations.SignInErrorPage;
  const emailNotVerified = error === "AccessDenied";
  const message = emailNotVerified ? t.emailNotVerified : t.other;

  return (
    <HeroMessage eyebrow={t.eyebrow} title={message.title} lede={message.lede}>
      {emailNotVerified && (
        <a
          href={kompassiEmailVerificationUrl}
          className={heroActionClasses.primary}
        >
          {t.verifyInKompassi}
        </a>
      )}
      <SignInButton
        className={
          emailNotVerified
            ? heroActionClasses.secondary
            : heroActionClasses.primary
        }
        redirectTo="/"
      >
        {t.signInAgain}
      </SignInButton>
      <Link href="/" className={heroActionClasses.quiet}>
        {translations.NotFoundPage.frontPage}
      </Link>
    </HeroMessage>
  );
}
