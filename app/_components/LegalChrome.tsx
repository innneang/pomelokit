import Link from "next/link";
import "../legal.css";

type TocItem = { id: string; label: string };

function PomiMark() {
  return (
    <svg className="brand__mark" viewBox="0 0 40 40" aria-hidden="true">
      <ellipse
        cx="26"
        cy="6"
        rx="6"
        ry="3.4"
        fill="#34C77B"
        transform="rotate(-28 26 6)"
      />
      <rect x="18" y="5" width="3" height="7" rx="1.5" fill="#1FA862" />
      <circle cx="20" cy="24" r="15" fill="#FFC83D" />
      <ellipse
        cx="13"
        cy="17"
        rx="5"
        ry="3.4"
        fill="#FFF2B8"
        opacity="0.75"
        transform="rotate(-20 13 17)"
      />
      <circle cx="14" cy="27" r="3" fill="#FF8FB0" opacity="0.9" />
      <circle cx="26" cy="27" r="3" fill="#FF8FB0" opacity="0.9" />
      <circle cx="16" cy="23" r="2.4" fill="#2A1B2E" />
      <circle cx="24" cy="23" r="2.4" fill="#2A1B2E" />
      <path
        d="M16 30 q4 4 8 0"
        stroke="#2A1B2E"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function LegalChrome({
  title,
  updated,
  intro,
  toc,
  children,
  eyebrow = "Legal",
}: {
  title: string;
  updated?: string;
  intro: string;
  toc: TocItem[];
  children: React.ReactNode;
  eyebrow?: string;
}) {
  return (
    <>
      <header className="nav legal-topbar">
        <div className="wrap nav__in">
          <Link className="brand" href="/" aria-label="PomeloKit home">
            <PomiMark />
            <span>
              <b>Pomelo</b>
              <i>Kit</i>
            </span>
          </Link>
          <Link className="legal-back" href="/">
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="legal">
        <div className="blob blob--1" style={{ top: "-140px", right: "-120px" }} />
        <div className="blob blob--3" style={{ top: "30%", left: "-160px" }} />
        <div className="wrap">
          <article className="legal-doc">
            <header className="legal-hero">
              <span className="legal-eyebrow">
                <span className="dot" /> {eyebrow}
              </span>
              <h1>{title}</h1>
              {updated && (
                <p className="legal-meta">Last updated: {updated}</p>
              )}
              <p className="legal-intro">{intro}</p>
            </header>

            <nav className="legal-toc" aria-label="On this page">
              <h2>On this page</h2>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="legal-body">{children}</div>
          </article>
        </div>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div
            className="foot__bottom"
            style={{ borderTop: "none", paddingTop: 0 }}
          >
            <span>
              © 2026 MOE RESEARCH Co., Ltd. — PomeloKit. Squeezed with care.
            </span>
            <span className="legal-foot-links">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/support">Support</Link>
              <Link href="/">Home</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
