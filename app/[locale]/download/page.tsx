import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DownloadStart } from "@/components/DownloadStart";
import type { Locale } from "@/i18n/routing";
import { latestRelease } from "@/lib/release";

export default async function DownloadPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("downloadPage");
  const release = latestRelease();
  const downloadURL = release.downloadPath;
  const steps = [1, 2, 3] as const;

  return (
    <div className="download-page">
      <DownloadStart href={downloadURL} />
      <header className="download-header">
        <a href={`/${locale}`} aria-label={t("back")}>
          <Image src="/brand/hotkeygo/hotkeygo-logo-for-light-bg.svg" alt="hotkeygo" width={698} height={174} priority unoptimized />
        </a>
        <a className="download-back" href={`/${locale}`}><span aria-hidden>←</span> {t("back")}</a>
      </header>
      <main className="download-main">
        <section className="download-intro" aria-labelledby="download-title">
          <div className="download-eyebrow"><span /> {t("eyebrow")}</div>
          <h1 id="download-title">{t("title")}<br /><span>{t("accent")}</span></h1>
          <p>{t("intro")}</p>
          <p className="download-fallback">{t("fallback")} <a href={downloadURL} download aria-label={t("downloadLabel")}>{t("link")}</a>.</p>
          <div className="download-meta"><span>[ ^_- ]</span> {t("meta", { version: release.version, minimumVersion: release.minimumSystemVersion })}</div>
        </section>
        <section className="download-setup" aria-labelledby="setup-title">
          <div className="download-setup-head"><span>{t("setup")}</span><span aria-hidden>↘</span></div>
          <ol>
            {steps.map((step) => (
              <li key={step}>
                <span className="download-step-number">0{step}</span>
                <div><h2>{t(`step${step}`)}</h2><p>{t(`detail${step}`)}</p></div>
                <span className="download-step-mark" aria-hidden>{step === 3 ? "↗" : "↓"}</span>
              </li>
            ))}
          </ol>
          <div className="download-setup-foot"><span>[ ^_- ]</span><span>{t("foot")}</span></div>
        </section>
      </main>
    </div>
  );
}
