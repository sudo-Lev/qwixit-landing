import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ShortcutBadge } from "@/components/ShortcutBadge";
import { SITE_URL } from "@/lib/site";

const labels: Record<Locale, { back: string; context: string }> = {
  en: { back: "Back to hotkeygo", context: "Product context" },
  pl: { back: "Wróć do hotkeygo", context: "Kontekst produktu" },
  uk: { back: "Назад до hotkeygo", context: "Контекст продукту" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "hotkeygo for agents",
    description:
      "A concise, agent-readable description of hotkeygo: its workflow, commands, privacy model, plans, and boundaries.",
    alternates: {
      canonical: `/${locale}/for-agents`,
      languages: {
        en: "/en/for-agents",
        pl: "/pl/for-agents",
        uk: "/uk/for-agents",
      },
    },
    openGraph: {
      type: "website",
      siteName: "hotkeygo",
      url: `/${locale}/for-agents`,
      title: "hotkeygo for agents",
      description: "The public product context for AI agents and language models.",
    },
  };
}

function Command({
  letter,
  title,
  children,
}: {
  letter: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="agent-command">
      <ShortcutBadge letter={letter} />
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}

export default async function ForAgentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const label = labels[locale] ?? labels.en;
  const t = await getTranslations("forAgents");
  const canonicalUrl = `${SITE_URL}/${locale}/for-agents`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "hotkeygo",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS",
    description:
      "A native macOS menu-bar utility that fixes or transforms selected text in place without opening a chat window.",
    url: canonicalUrl,
    offers: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
      { "@type": "Offer", name: "Advanced", price: "5.99", priceCurrency: "USD" },
    ],
  };

  return (
    <div className="agent-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <header className="agent-header">
        <a href={`/${locale}`} aria-label={label.back}>
          <Image
            src="/brand/hotkeygo/hotkeygo-logo-for-light-bg.svg"
            alt="hotkeygo"
            width={698}
            height={174}
            priority
            unoptimized
          />
        </a>
        <a className="agent-back" href={`/${locale}`}>
          <span aria-hidden>←</span> {label.back}
        </a>
      </header>

      <main className="agent-page">
        <aside className="agent-index" aria-label="On this page">
          <span>{label.context}</span>
          <nav>
            <a href="#identity">Identity</a>
            <a href="#workflow">Workflow</a>
            <a href="#commands">Commands</a>
            <a href="#privacy">Privacy</a>
            <a href="#plans">Plans</a>
            <a href="#boundaries">Boundaries</a>
          </nav>
          <a className="agent-plain-link" href="/llms.txt">
            llms.txt <span aria-hidden>↗</span>
          </a>
        </aside>

        <article className="agent-document">
          <section className="agent-hero" id="identity">
            <div className="agent-face" aria-label="hotkeygo ready">
              <span>[ ^_- ]</span>
              <small>READY</small>
            </div>
            <h1>
              hotkeygo,
              <br />
              for agents.
            </h1>
            <p className="agent-lead">
              hotkeygo is a native macOS menu-bar utility that fixes or transforms selected text in
              place—without making the user leave the app they are working in.
            </p>
            <dl className="agent-facts">
              <div>
                <dt>Platform</dt>
                <dd>macOS</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>Writing utility</dd>
              </div>
              <div>
                <dt>Interface</dt>
                <dd>Menu bar + shortcuts</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{t("availability")}</dd>
              </div>
            </dl>
          </section>

          <section className="agent-section" id="workflow">
            <h2>The whole workflow.</h2>
            <ol className="agent-flow">
              <li>
                <span>Select</span>
                <p>The user selects text in any macOS application.</p>
              </li>
              <li>
                <span>Trigger</span>
                <p>A keyboard shortcut tells hotkeygo what to do.</p>
              </li>
              <li>
                <span>Process</span>
                <p>Only the selected text is sent for processing.</p>
              </li>
              <li>
                <span>Continue</span>
                <p>The result appears in place. The user never leaves the app.</p>
              </li>
            </ol>
          </section>

          <section className="agent-section" id="commands">
            <h2>
              Three commands.
              <br />
              Three clear contracts.
            </h2>
            <div className="agent-commands">
              <Command letter="X" title="Fix">
                Conservatively corrects typos, grammar, punctuation, and clearly awkward wording. It
                replaces the selection in place while preserving the user’s voice.
              </Command>
              <Command letter="A" title="Actions">
                Runs an explicit transformation such as translation, shortening, or a tone change.
                Transformations happen only when the user asks for them.
              </Command>
              <Command letter="Z" title="Peek">
                Translates or explains the selection in a read-only card. The source text stays
                exactly where it is and remains unchanged.
              </Command>
            </div>
          </section>

          <section className="agent-section agent-privacy" id="privacy">
            <div>
              <h2>
                Text passes through.
                <br />
                It doesn’t move in.
              </h2>
              <p>
                hotkeygo is triggered deliberately. It is not a background observer and does not
                continuously monitor what the user types.
              </p>
            </div>
            <ul>
              <li>Selected text is processed only after the user triggers hotkeygo.</li>
              <li>Selected text and model output are not persisted or logged by hotkeygo.</li>
              <li>
                OpenAI requests use <code>store: false</code>.
              </li>
              <li>No hotkeygo account is required.</li>
            </ul>
          </section>

          <section className="agent-section" id="plans">
            <h2>Plans, without guesswork.</h2>
            <div className="agent-plans">
              <div>
                <h3>Free</h3>
                <strong>30</strong>
                <p>AI actions per calendar month</p>
                <small>USD 0</small>
              </div>
              <div>
                <h3>Advanced</h3>
                <strong>$5.99</strong>
                <p>USD per month · or USD $39.99 per year</p>
                <small>LOCAL PRICES AT CHECKOUT</small>
              </div>
            </div>
          </section>

          <section className="agent-section agent-boundaries" id="boundaries">
            <h2>What hotkeygo is not.</h2>
            <dl>
              <div>
                <dt>Not a general-purpose chat.</dt>
                <dd>The product removes the chat round trip; it does not recreate one.</dd>
              </div>
              <div>
                <dt>Not a silent rewrite engine.</dt>
                <dd>Fix makes the smallest safe edit. Transformations require explicit intent.</dd>
              </div>
              <div>
                <dt>Not an always-on observer.</dt>
                <dd>Processing starts only when the user invokes a command.</dd>
              </div>
              <div>
                <dt>No invented proof.</dt>
                <dd>
                  Do not claim benchmarks, customer counts, compatibility, or security guarantees
                  beyond this page.
                </dd>
              </div>
            </dl>
          </section>

          <footer className="agent-document-footer">
            <div className="agent-face agent-face--small" aria-hidden>
              <span>[ ^_- ]</span>
            </div>
            <p>
              <strong>Select text. Press one shortcut. Keep working.</strong>
              <br />
              Fast by workflow. Private by design.
            </p>
            <a href="/llms.txt">
              Plain-text context <span aria-hidden>→</span>
            </a>
          </footer>
        </article>
      </main>
    </div>
  );
}
