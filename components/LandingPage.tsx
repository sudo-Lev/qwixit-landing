import Image from "next/image";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { TapLink } from "./TapLink";
import { HeroWindow, type HeroWindowCopy } from "./HeroWindow";
import { ProductHud } from "./ProductHud";
import { SpeedRace, type RaceCopy } from "./SpeedRace";
import { Coach, type CoachCopy } from "./Coach";
import { ShortcutBadge } from "./ShortcutBadge";
import { BillingToggle } from "./BillingToggle";
import { SendToMac, type SendToMacCopy } from "./SendToMac";

type CopyKey =
  | "cta"
  | "ctaHandheld"
  | "navHow"
  | "navPrivacy"
  | "navPricing"
  | "heroStatus"
  | "heroA"
  | "heroB"
  | "heroBody"
  | "heroNote"
  | "fastTitle"
  | "fastBody"
  | "privateTitle"
  | "privateBody"
  | "workTitleA"
  | "workTitleB"
  | "workBody"
  | "fixBody"
  | "actionsBody"
  | "peekBody"
  | "privacyTitleA"
  | "privacyTitleB"
  | "privacyBody"
  | "pricingTitleA"
  | "pricingTitleB"
  | "pricingBody"
  | "freeActions"
  | "monthlyUnit"
  | "localPrice"
  | "finalA"
  | "finalB"
  | "finalBody"
  | "footerAgents"
  | "footerUtility"
  | "fixStatus"
  | "actionsStatus"
  | "peekStatus"
  | "homeLabel"
  | "navLabel"
  | "language"
  | "promisesLabel"
  | "slackMockLabel"
  | "menuBarLabel";

type TrustCopy = {
  cards: { title: string; body: string; pills: string[] }[];
  selection: string;
  traceDone: string;
  steps: { title: string; note: string }[];
};

type PlansCopy = {
  freeRefill: string;
  freeTag: string;
  freeFeatures: string[];
  advancedFeatures: string[];
  monthly: string;
  yearly: string;
  perMonth: string;
  billedYearly: string;
  year: string;
};

export type LandingCopy = Record<CopyKey, string> & { race: RaceCopy; trust: TrustCopy; plans: PlansCopy };

const legalFooter: Record<Locale, { privacy: string; terms: string; label: string }> = {
  en: { privacy: "Privacy Policy", terms: "Terms of Service", label: "Legal" },
  pl: { privacy: "Prywatność", terms: "Regulamin", label: "Informacje prawne" },
  uk: { privacy: "Конфіденційність", terms: "Умови використання", label: "Правова інформація" },
};

function Download({
  label,
  handheldLabel,
  locale,
  compact = false,
  inverse = false,
}: {
  label: string;
  handheldLabel: string;
  locale: Locale;
  compact?: boolean;
  inverse?: boolean;
}) {
  return (
    <TapLink
      href={`/${locale}/download`}
      className={`download-button ${compact ? "download-button--compact" : ""} ${inverse ? "download-button--inverse" : ""}`}
    >
      <span className="download-button__inner">
        <span>
          <span className="for-desktop">{label}</span>
          <span className="for-handheld">{handheldLabel}</span>
        </span>
      </span>
    </TapLink>
  );
}

function Status({
  tone = "ready",
  className = "",
  children,
}: {
  tone?: "ready" | "transform" | "unchanged";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={`status status--${tone} ${className}`}>
      <i />
      {children}
    </span>
  );
}

function RoundTrip({ copy }: { copy: LandingCopy }) {
  return (
    <section className="section old-way" id="how-it-works">
      <SpeedRace copy={copy.race} />
      <div className="promise-pair" aria-label={copy.promisesLabel}>
        <article className="promise-card promise-card--fast">
          <span className="promise-code">FAST / WORKFLOW</span>
          <h3>{copy.fastTitle}</h3>
          <p>{copy.fastBody}</p>
          <i aria-hidden />
        </article>
        <article className="promise-card promise-card--private">
          <span className="promise-code">PRIVATE / DESIGN</span>
          <h3>{copy.privateTitle}</h3>
          <p>{copy.privateBody}</p>
          <i aria-hidden />
        </article>
      </div>
    </section>
  );
}

/** A background app window: tells "it works in any app you type in". */
function GhostApp({ kind, title, children }: { kind: "mail" | "notes" | "docs"; title: string; children: ReactNode }) {
  return (
    <div className={`ghost-app ghost-app--${kind}`} aria-hidden>
      <div className="ghost-app__bar">
        <span className="traffic">
          <i />
          <i />
          <i />
        </span>
        <span>{title}</span>
      </div>
      <div className="ghost-app__body">{children}</div>
    </div>
  );
}

function FixDemo({ label }: { label: string }) {
  return (
    <div className="fix-stage" data-coach="fix">
      <GhostApp kind="docs" title="Docs">
        <b>Release notes</b>
        <p>
          The new onboarding <ins>flow</ins> ships with 0.9.
        </p>
        <i />
        <i />
      </GhostApp>
      <GhostApp kind="notes" title="Notes">
        <b>Launch checklist</b>
        <p>
          <ins>Schedule</ins> the post for Tuesday
        </p>
        <i />
      </GhostApp>
      <GhostApp kind="mail" title="Mail">
        <span className="ghost-app__to">To: team@</span>
        <p>
          <ins>Thanks</ins> for the quick review!
        </p>
        <i />
      </GhostApp>

      <div
        className="slack"
        role="img"
        aria-label={label}
      >
        <div className="slack__top">
          <span className="traffic">
            <i />
            <i />
            <i />
          </span>
          <span className="slack__nav" aria-hidden>
            ‹ ›
          </span>
          <span className="slack__search">Search Launch Crew</span>
        </div>
        <div className="slack__main">
          <aside className="slack__side">
            <div className="slack__team">
              Launch Crew <span>▾</span>
            </div>
            <div className="slack__group">Channels</div>
            <div className="slack__item"># general</div>
            <div className="slack__item is-active"># launch</div>
            <div className="slack__item"># design</div>
            <div className="slack__group">Direct messages</div>
            <div className="slack__item slack__dm">
              <i style={{ background: "#e8912d" }} />
              Maya
            </div>
            <div className="slack__item slack__dm">
              <i style={{ background: "#2eb67d" }} />
              Oleh
            </div>
          </aside>
          <section className="slack__channel">
            <header className="slack__chan-head">
              <b># launch</b>
              <span>8</span>
            </header>
            <div className="slack__feed">
              <div className="slack__msg">
                <i className="slack__avatar" style={{ background: "#e8912d" }}>
                  M
                </i>
                <div>
                  <p className="slack__meta">
                    <b>Maya</b> <span>10:42 AM</span>
                  </p>
                  <p>Pushed 0.9 to TestFlight. Can someone ping the team?</p>
                </div>
              </div>
            </div>
            <div className="slack__composer">
              <div className="slack__tools" aria-hidden>
                <b>B</b>
                <i>I</i>
                <s>S</s>
                <span>&lt;/&gt;</span>
                <span>≡</span>
              </div>
              <p className="fix-text">
                <del>hey</del>
                <ins>Hey</ins> team, the beta build is almost <del>redy</del>
                <ins>ready</ins>. <del>pls</del>
                <ins>Please</ins> test it and tell me <del>whats</del>
                <ins>what’s</ins> broken<ins>.</ins>
              </p>
              <div className="slack__actions" aria-hidden>
                <span>+</span>
                <span>Aa</span>
                <span>@</span>
                <span className="slack__send">➤</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="fix-stage__hud">
        <ProductHud state="success" />
      </div>
    </div>
  );
}

const workflowMockCopy = {
  en: {
    search: "Search…",
    source: "English · 18 words",
    actionFooter: "Replaces selection · ⌘Z undo",
    peekSearch: "Search…",
    peekSource: "Ukrainian · 18 words",
    peekFooter: "↵ copy · ⇥ / 1–8 switch · Esc close",
    actionAria: "hotkeygo Actions palette with numbered language chips and one Casual rewrite choice. Choosing an action replaces the selection.",
    peekAria: "hotkeygo Peek with searchable language chips above an English translation of Ukrainian text. The source remains unchanged.",
  },
  uk: {
    search: "Пошук…",
    source: "Англійська · 18 слів",
    actionFooter: "Замінює виділення · ⌘Z скасувати",
    peekSearch: "Пошук…",
    peekSource: "Українська · 18 слів",
    peekFooter: "↵ копіювати · ⇥ / 1–8 змінити · Esc закрити",
    actionAria: "Палітра Actions hotkeygo з нумерованими мовними чипами й одним стилем Casual. Вибір дії замінює виділений текст.",
    peekAria: "Peek hotkeygo з пошуком і мовними чипами над англійським перекладом українського тексту. Оригінал не змінюється.",
  },
  pl: {
    search: "Szukaj…",
    source: "Angielski · 18 słów",
    actionFooter: "Zastępuje zaznaczenie · ⌘Z cofnij",
    peekSearch: "Szukaj…",
    peekSource: "Ukraiński · 18 słów",
    peekFooter: "↵ kopiuj · ⇥ / 1–8 zmień · Esc zamknij",
    actionAria: "Paleta Actions hotkeygo z ponumerowanymi językami i jednym stylem Casual. Wybór działania zastępuje zaznaczony tekst.",
    peekAria: "Peek hotkeygo z wyszukiwaniem i językami nad angielskim tłumaczeniem ukraińskiego tekstu. Oryginał pozostaje bez zmian.",
  },
} satisfies Record<Locale, {
  search: string;
  source: string;
  actionFooter: string;
  peekSearch: string;
  peekSource: string;
  peekFooter: string;
  actionAria: string;
  peekAria: string;
}>;

function ActionPalette({ locale }: { locale: Locale }) {
  const labels = workflowMockCopy[locale];
  const languages = locale === "pl"
    ? ["Polski", "Українська", "Français", "日本語", "한국어", "Español", "Português (Brasil)"]
    : ["Українська", "Polski", "Français", "日本語", "한국어", "Español", "Português (Brasil)"];

  return (
    <div
      className="action-palette product-panel"
      data-coach="actions"
      role="img"
      aria-label={labels.actionAria}
    >
      <div className="palette-head">
        <i className="palette-caret" aria-hidden />
        <span className="palette-search">{labels.search}</span>
        <small>{labels.source}</small>
      </div>
      <div className="palette-list">
        <div className="palette-chip-group">
          {languages.map((language, index) => (
            <span
              className={`mock-chip ${index === 0 ? "is-active" : ""}`}
              key={language}
            >
              <span className="mock-chip__inner">
                <b>{language}</b>
                <span>{index === 0 ? "↵" : index + 1}</span>
              </span>
            </span>
          ))}
        </div>
        <div className="palette-separator" />
        <div className="palette-chip-group">
          <span className="mock-chip mock-chip--persona">
            <span className="mock-chip__inner">
              <span className="mock-chip__face" aria-hidden>[ ^‿^ ]</span>
              <b>Casual</b>
              <span>8</span>
            </span>
          </span>
        </div>
      </div>
      <div className="palette-foot">
        <span>{labels.actionFooter}</span>
      </div>
    </div>
  );
}

function PeekCard({ locale }: { locale: Locale }) {
  const labels = workflowMockCopy[locale];
  const languages = ["English", "Українська", "Polski", "Français", "日本語", "한국어", "Español", "Português (Brasil)"];

  return (
    <div
      className="peek-card product-panel"
      data-coach="peek"
      role="img"
      aria-label={labels.peekAria}
    >
      <div className="peek-head">
        <strong className="peek-title">Peek</strong>
        <i className="peek-caret" aria-hidden />
        <span className="peek-search">{labels.peekSearch}</span>
        <small>{labels.peekSource}</small>
        <span className="panel-control" aria-hidden>
          <svg viewBox="0 0 12 12" focusable="false">
            <path d="M3.5 3.5 8.5 8.5M8.5 3.5 3.5 8.5" />
          </svg>
        </span>
      </div>
      <div className="peek-language-group">
        {languages.map((language, index) => (
          <span
            className={`mock-chip ${index === 0 ? "is-active" : ""}`}
            key={language}
          >
            <span className="mock-chip__inner">
              <b>{language}</b>
              <span>{index === 0 ? "↵" : index + 1}</span>
            </span>
          </span>
        ))}
      </div>
      <div className="peek-divider" />
      <div className="peek-body">
        <p>
          Hi everyone — the beta build is almost ready. Please test it and tell me what’s broken.
        </p>
      </div>
      <div className="peek-foot">
        <span>{labels.peekFooter}</span>
      </div>
    </div>
  );
}

function Workflows({ copy, locale }: { copy: LandingCopy; locale: Locale }) {
  return (
    <section className="section workflows" id="workflows">
      <div className="section-heading">
        <h2>
          {copy.workTitleA}
          <br />
          {copy.workTitleB}
        </h2>
        <p>{copy.workBody}</p>
      </div>
      <div className="workflow-list">
        <article className="workflow-row">
          <div className="workflow-copy">
            <ShortcutBadge letter="X" size="standard" />
            <h3>Fix</h3>
            <p>{copy.fixBody}</p>
            <Status>{copy.fixStatus}</Status>
          </div>
          <FixDemo label={copy.slackMockLabel} />
        </article>
        <article className="workflow-row">
          <div className="workflow-copy">
            <ShortcutBadge letter="A" size="standard" />
            <h3>Actions</h3>
            <p>{copy.actionsBody}</p>
            <Status tone="transform">{copy.actionsStatus}</Status>
          </div>
          <ActionPalette locale={locale} />
        </article>
        <article className="workflow-row">
          <div className="workflow-copy">
            <ShortcutBadge letter="Z" size="standard" />
            <h3>Peek</h3>
            <p>{copy.peekBody}</p>
            <Status tone="unchanged">{copy.peekStatus}</Status>
          </div>
          <PeekCard locale={locale} />
        </article>
      </div>
    </section>
  );
}

const trustIcons = [
  <svg key="kept" viewBox="0 0 24 24" aria-hidden focusable="false">
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6z" />
    <path d="m8.8 12 2.2 2.2 4.4-4.4" />
  </svg>,
  <svg key="account" viewBox="0 0 24 24" aria-hidden focusable="false">
    <circle cx="10" cy="8" r="4" />
    <path d="M3 21c1.5-4 4-6 7-6" />
    <path d="m15 15 6 6M21 15l-6 6" />
  </svg>,
  <svg key="menubar" viewBox="0 0 24 24" aria-hidden focusable="false">
    <rect x="3" y="4" width="18" height="13" rx="1" />
    <path d="M3 8h18M8 21h8M12 17v4" />
  </svg>,
];

const traceIcons = [
  <path key="cmd" d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z" />,
  <>
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22 11 13 2 9z" />
  </>,
  <>
    <path d="m8 3-4 4 4 4" />
    <path d="M4 7h16" />
    <path d="m16 21 4-4-4-4" />
    <path d="M20 17H4" />
  </>,
  <>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="m19 6-1 14H6L5 6" />
    <path d="M10 11v5M14 11v5" />
  </>,
];

type TraceLeaf = { branch: "├─" | "└─"; k: string; op?: "=" | "→"; v?: ReactNode; tag?: string; tone?: "warn" };

function traceLeaves(copy: TrustCopy): TraceLeaf[][] {
  return [
    [{ branch: "└─", k: "text", op: "=", v: <span className="trace-del">{copy.selection}</span>, tag: "TRANSIENT" }],
    [
      { branch: "├─", k: "model", op: "=", v: "OpenAI · Anthropic" },
      { branch: "├─", k: "openai.store", op: "=", v: <em>false</em> },
      { branch: "└─", k: "anthropic.data_restriction", op: "=", v: <em>false</em> },
    ],
    [{ branch: "└─", k: "result", op: "→", tag: "REPLACED IN PLACE" }],
    [
      { branch: "├─", k: "text", op: "=", tag: "NOT KEPT", tone: "warn" },
      { branch: "├─", k: "history", op: "=", tag: "NONE", tone: "warn" },
      { branch: "└─", k: "usage", op: "=", v: "anon ID · model · action", tag: "NO TEXT" },
    ],
  ];
}

const stepHeads = ["trigger", "request", "replace", "after"];

function Trust({ copy }: { copy: LandingCopy }) {
  const trust = copy.trust;
  const leaves = traceLeaves(trust);
  return (
    <section className="trust-section" id="privacy">
      <div className="section trust-inner">
        <div className="trust-intro">
          <span className="trust-eyebrow">
            <span className="terminal-face" aria-hidden>
              <i>[</i> ¬_¬ <i>]</i>
            </span>
            {copy.privateTitle}
          </span>
          <h2>
            {copy.privacyTitleA} {copy.privacyTitleB}
          </h2>
          <p>{copy.privacyBody}</p>
          <div className="neo">
            <ul className="neo__in trust-claims">
              {trust.cards.map((card, index) => (
                <li className="trust-claim" key={card.title}>
                  <span className="trust-claim__icon">{trustIcons[index]}</span>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                    <span className="trust-claim__tags">
                      {card.pills.map((pill) => (
                        <span key={pill}>{pill}</span>
                      ))}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="neo neo--dark trust-trace" data-coach="privacy">
          <div className="neo__in">
            <header className="trust-trace__head">
              <span className="trust-trace__path">
                ~/hotkeygo <i>›</i> <b>privacy.trace</b>
              </span>
              <span className="trust-trace__chips" aria-hidden>
                <span className="trust-trace__store">store: false</span>
                <span className="trust-trace__live">● LIVE</span>
              </span>
            </header>
            <ol className="trace">
              {trust.steps.map((step, index) => (
                <li className={`trace-step trace-step--${index + 1}`} key={stepHeads[index]}>
                  <div className="trace-row trace-row--head">
                    <span className="trace-caret" aria-hidden>
                      ▾
                    </span>
                    <span className="trace-icon" aria-hidden>
                      <svg viewBox="0 0 24 24" focusable="false">
                        {traceIcons[index]}
                      </svg>
                    </span>
                    <b>{stepHeads[index]}</b>
                    <span className="trace-note">
                      <strong>{step.title}</strong> · {step.note}
                    </span>
                    <span className="trace-no" aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="trace-leaves">
                    {(leaves[index] ?? []).map((leaf) => (
                      <li className="trace-row" key={leaf.k}>
                        <span className="trace-branch" aria-hidden>
                          {leaf.branch}
                        </span>
                        <span>{leaf.k}</span>
                        {leaf.op && <span className="trace-op">{leaf.op}</span>}
                        {leaf.v !== undefined && <span className="trace-value">{leaf.v}</span>}
                        {leaf.tag && (
                          <span className={`trace-tag${leaf.tone ? " trace-tag--warn" : ""}`}>{leaf.tag}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p className="trust-trace__foot">
              $ hotkeygo --trace <b>done</b> · {trust.traceDone}
              <i aria-hidden>▍</i>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuBarPanel({ label, version }: { label: string; version: string }) {
  return (
    <div
      className="menubar-panel product-panel"
      data-coach="pricing"
      role="img"
      aria-label={label}
    >
      <div className="menubar-utility">
        <span className="menubar-info" aria-hidden>
          <svg viewBox="0 0 16 16" focusable="false">
            <circle cx="8" cy="8" r="6.25" />
            <path d="M8 7v4" />
            <circle cx="8" cy="4.75" r=".55" className="menubar-info__dot" />
          </svg>
        </span>
        <span className="menubar-version">v{version}</span>
        <span className="menubar-utility-spacer" />
        <span className="menubar-access" aria-hidden>
          <span>Access</span>
          <i />
        </span>
      </div>
      <div className="menubar-plan-row">
        <span className="menubar-face" aria-hidden>[ ^_^ ]</span>
        <div className="menubar-plan">
          <span className="menubar-plan-heading">
            <strong>Free</strong>
            <span className="menubar-meter" aria-hidden>
              <i className="is-filled" />
              <i className="is-filled" />
              <i />
            </span>
          </span>
          <small>20 / 30 used</small>
        </div>
        <ShortcutBadge letter="X" size="standard" />
        <span className="menubar-usage-ticks" aria-hidden>
          {Array.from({ length: 30 }, (_, index) => (
            <i className={index < 20 ? "is-used" : ""} key={index} />
          ))}
        </span>
      </div>
      <div className="menubar-review">
        <span className="menubar-review__icon" aria-hidden>
          <svg viewBox="0 0 24 16" focusable="false">
            <path d="M2 8c2.7-4 6-6 10-6s7.3 2 10 6c-2.7 4-6 6-10 6S4.7 12 2 8Z" />
            <circle cx="12" cy="8" r="2.2" />
          </svg>
        </span>
        <span className="menubar-review__copy">
          <strong>Preview &amp; Approve</strong>
          <small>Nothing changes until you approve</small>
        </span>
        <span className="menubar-toggle" aria-hidden>
          <i />
          <b>OFF</b>
        </span>
      </div>
      <div className="menubar-actions">
        <div className="menubar-actions__top">
          <span className="menubar-action">
            <span className="menubar-action__inner">
              <svg viewBox="0 0 16 16" focusable="false" aria-hidden>
                <path d="M6.7 1.5h2.6l.4 1.8c.5.2.9.4 1.3.8l1.8-.5 1.3 2.3-1.4 1.2a5 5 0 0 1 0 1.5l1.4 1.2-1.3 2.3-1.8-.5c-.4.4-.8.6-1.3.8l-.4 1.8H6.7l-.4-1.8a5 5 0 0 1-1.3-.8l-1.8.5-1.3-2.3 1.4-1.2a5 5 0 0 1 0-1.5L1.9 5.9l1.3-2.3 1.8.5c.4-.4.8-.6 1.3-.8l.4-1.8Z" />
                <circle cx="8" cy="7.9" r="1.8" />
              </svg>
              <b>Settings</b>
            </span>
          </span>
          <span className="menubar-action menubar-action--quit">
            <span className="menubar-action__inner">
              <svg viewBox="0 0 16 16" focusable="false" aria-hidden>
                <path d="M8 1.5v6" />
                <path d="M4.1 3.8a6 6 0 1 0 7.8 0" />
              </svg>
              <b>Quit</b>
            </span>
          </span>
        </div>
        <span className="menubar-action menubar-action--wide">
          <span className="menubar-action__inner">
            <svg viewBox="0 0 16 16" focusable="false" aria-hidden>
              <path d="m8 1 1.5 5.5L15 8l-5.5 1.5L8 15l-1.5-5.5L1 8l5.5-1.5L8 1Z" />
              <path d="m13 1 .6 2.4L16 4l-2.4.6L13 7l-.6-2.4L10 4l2.4-.6L13 1Z" />
            </svg>
            <b>Onboarding</b>
          </span>
        </span>
      </div>
    </div>
  );
}
function Pricing({ copy, locale, version }: { copy: LandingCopy; locale: Locale; version: string }) {
  const plans = copy.plans;
  return (
    <section className="section pricing-section" id="pricing">
      <div className="pricing-copy">
        <h2>
          {copy.pricingTitleA}
          <br />
          {copy.pricingTitleB}
        </h2>
        <p>{copy.pricingBody}</p>
        <MenuBarPanel label={copy.menuBarLabel} version={version} />
      </div>
      <div className="price-table">
        <article className="neo plan plan--free">
          <div className="neo__in">
            <header className="plan__head">
              <span className="plan__name">FREE</span>
              <span className="plan__tag">{plans.freeTag}</span>
            </header>
            <div className="plan__big">
              <strong>30</strong>
              <span>{copy.freeActions}</span>
            </div>
            <p className="plan__refill">
              <i aria-hidden>↻</i> {plans.freeRefill}
            </p>
            <ul className="plan__features">
              {plans.freeFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className="plan__foot">FREE · $0</p>
          </div>
        </article>
        <article className="neo neo--dark plan plan--advanced">
          <div className="neo__in">
            <header className="plan__head">
              <span className="plan__name">ADVANCED</span>
            </header>
            <BillingToggle
              labels={{
                monthly: plans.monthly,
                yearly: plans.yearly,
                perMonth: plans.perMonth,
                billedYearly: plans.billedYearly,
                unit: copy.monthlyUnit,
                year: plans.year,
              }}
              monthly={{ price: "$5.99", cents: 599 }}
              yearly={{ price: "$39.99", cents: 3999 }}
            />
            <ul className="plan__features plan__features--dark">
              {plans.advancedFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
              <li>{copy.localPrice}</li>
            </ul>
            <Download locale={locale} label={copy.cta} handheldLabel={copy.ctaHandheld} compact inverse />
          </div>
        </article>
      </div>
    </section>
  );
}

export function LandingPage({
  locale,
  copy,
  heroWindow,
  coach,
  sendToMac,
  releaseVersion,
}: {
  locale: Locale;
  copy: LandingCopy;
  heroWindow: HeroWindowCopy;
  coach: CoachCopy;
  sendToMac: SendToMacCopy;
  releaseVersion: string;
}) {
  return (
    <div className="site-shell">
      <Coach copy={coach} />
      <header className="site-header">
        <a href={`/${locale}`} aria-label={copy.homeLabel}>
          <Image
            src="/brand/hotkeygo/hotkeygo-logo-for-light-bg.svg"
            alt="hotkeygo"
            width={698}
            height={174}
            priority
            unoptimized
          />
        </a>
        <nav aria-label={copy.navLabel}>
          <a href="#how-it-works">{copy.navHow}</a>
          <a href="#privacy">{copy.navPrivacy}</a>
          <a href="#pricing">{copy.navPricing}</a>
        </nav>
        <div className="header-actions">
          <LocaleSwitcher current={locale} label={copy.language} />
          <Download locale={locale} label={copy.cta} handheldLabel={copy.ctaHandheld} compact />
        </div>
      </header>
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <Status>{copy.heroStatus}</Status>
            <h1>
              {copy.heroA}
              <br />
              <span>{copy.heroB}</span>
            </h1>
            <p>{copy.heroBody}</p>
            <div className="hero-promises" aria-label={copy.promisesLabel}>
              <span className="hero-promise hero-promise--fast">
                <svg viewBox="0 0 10 10" aria-hidden focusable="false">
                  <path d="M6 0.5 1.8 5.6h2.9L3.9 9.5 8.2 4.3H5.3L6 0.5Z" />
                </svg>
                {copy.fastTitle}
              </span>
              <span className="hero-promise hero-promise--private">
                <svg viewBox="0 0 10 10" aria-hidden focusable="false">
                  <path d="M3.2 4.4V3a1.8 1.8 0 0 1 3.6 0v1.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M1.8 4.4h6.4v5H1.8z" />
                </svg>
                {copy.privateTitle}
              </span>
            </div>
            <div className="hero-actions for-desktop">
              <Download locale={locale} label={copy.cta} handheldLabel={copy.ctaHandheld} />
              <ShortcutBadge letter="X" size="large" />
            </div>
            <div className="for-handheld">
              <SendToMac copy={sendToMac} locale={locale} />
            </div>
            <small className="hero-note">{copy.heroNote}</small>
          </div>
          <HeroWindow copy={heroWindow} />
        </section>
        <RoundTrip copy={copy} />
        <Workflows copy={copy} locale={locale} />
        <Trust copy={copy} />
        <Pricing copy={copy} locale={locale} version={releaseVersion} />
        <section className="final-section">
          <Image
            src="/brand/hotkeygo/hotkeygo-logo-for-dark-bg.svg"
            alt="hotkeygo"
            width={698}
            height={174}
            unoptimized
          />
          <h2>
            {copy.finalA}
            <br />
            <span>{copy.finalB}</span>
          </h2>
          <p>{copy.finalBody}</p>
          <div className="final-actions" data-coach="final">
            <Download locale={locale} label={copy.cta} handheldLabel={copy.ctaHandheld} inverse />
            <ShortcutBadge letter="X" size="large" inverse />
          </div>
          <span className="final-face">[ ^_- ] &nbsp; READY WHEN YOU ARE</span>
        </section>
      </main>
      <footer className="site-footer">
        <Image
          src="/brand/hotkeygo/hotkeygo-logo-for-light-bg.svg"
          alt="hotkeygo"
          width={698}
          height={174}
          unoptimized
        />
        <span>hotkeygo © 2026</span>
        <nav className="legal-footer-nav" aria-label={legalFooter[locale].label}>
          <a href={`/${locale}/privacy`}>{legalFooter[locale].privacy}</a>
          <a href={`/${locale}/terms`}>{legalFooter[locale].terms}</a>
        </nav>
        <a className="agent-footer-link" href={`/${locale}/for-agents`}>
          <span className="agent-footer-face" aria-hidden>
            [ ^_- ]
          </span>
          <span>{copy.footerAgents}</span>
          <span aria-hidden>→</span>
        </a>
        <span>{copy.footerUtility}</span>
      </footer>
    </div>
  );
}
