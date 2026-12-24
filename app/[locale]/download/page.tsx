import { setRequestLocale } from "next-intl/server";
import { DownloadPage } from "@/components/DownloadPage";
import type { Locale } from "@/i18n/routing";

export default async function DownloadRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <DownloadPage locale={locale as Locale} />;
}
