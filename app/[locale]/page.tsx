import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { LandingPage, type LandingCopy } from "@/components/LandingPage";
import type { HeroWindowCopy } from "@/components/HeroWindow";
import type { CoachCopy } from "@/components/Coach";
import { MotionProvider } from "@/components/MotionProvider";
import { latestRelease } from "@/lib/release";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const messages = await getMessages();
  const release = latestRelease();
  const t = await getTranslations("landing");
  const landingCopy = {
    ...(messages.landing as unknown as LandingCopy),
    heroStatus: t("heroStatus", { version: release.version }),
    menuBarLabel: t("menuBarLabel", { version: release.version }),
  };
  const heroWindowCopy = messages.heroWindow as unknown as HeroWindowCopy;
  const coachCopy = messages.coach as unknown as CoachCopy;

  return (
    <MotionProvider>
      <LandingPage locale={locale as Locale} copy={landingCopy} heroWindow={heroWindowCopy} coach={coachCopy} sendToMac={messages.sendToMac} releaseVersion={release.version} />
    </MotionProvider>
  );
}
