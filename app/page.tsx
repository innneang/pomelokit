"use client";

import { useEffect, useRef } from "react";
import DeviceIcon from "./_components/DeviceIcon";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

const APP_STORE_URL = "https://apps.apple.com/us/app/pomelokit-ai-meeting-notes/id6784565256";
const platforms = [
  { id: "ios", name: "iPhone & iPad", system: "iOS & iPadOS", description: "Your next great idea, captured on the go.", action: "Download for iOS", color: "var(--pink)", button: "" },
  { id: "macos", name: "Mac", system: "macOS", description: "A little less note-taking at your desk.", action: "Download for macOS", color: "var(--yellow)", button: "btn--yellow" },
  { id: "watchos", name: "Apple Watch", system: "watchOS", description: "A tap on your wrist. A thought worth keeping.", action: "Get for watchOS", color: "var(--green)", button: "btn--ghost" },
] as const;

export default function Home() {
  const navRef = useRef<HTMLElement | null>(null);
  const heroWaveRef = useRef<HTMLDivElement | null>(null);
  const featWaveRef = useRef<HTMLDivElement | null>(null);
  const recTimeRef = useRef<HTMLSpanElement | null>(null);
  const transcriptRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const onScroll = () => {
      nav.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function buildWave(
      el: HTMLElement | null,
      count: number,
      opts: { height?: string } = {}
    ) {
      if (!el) return;
      el.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const bar = document.createElement("i");
        const dur = (0.8 + Math.random() * 0.9).toFixed(2);
        const delay = (Math.random() * -1.4).toFixed(2);
        bar.style.animationDuration = dur + "s";
        bar.style.animationDelay = delay + "s";
        if (opts.height) bar.style.height = opts.height;
        el.appendChild(bar);
      }
    }
    buildWave(heroWaveRef.current, 38);
    buildWave(featWaveRef.current, 30);
  }, []);

  useEffect(() => {
    const timeEl = recTimeRef.current;
    if (!timeEl) return;
    let s = 0;
    const id = setInterval(() => {
      s++;
      const m = String(Math.floor(s / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      timeEl.textContent = m + ":" + ss;
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const tEl = transcriptRef.current;
    if (!tEl) return;

    const speakers: Record<string, { name: string; color: string }> = {
      AM: { name: "Ana M.", color: "var(--pink)" },
      JD: { name: "Jordan D.", color: "var(--green)" },
      PR: { name: "Priya R.", color: "var(--yellow-ink)" },
    };
    const lines: [string, string][] = [
      ["AM", "Okay, let's lock the launch for the 14th."],
      ["JD", "Works for me — I'll own the press kit."],
      ["PR", "I'll finalize the pricing page by Friday."],
      ["AM", "Perfect. PomeloKit, you got all that?"],
    ];

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;

    function makeLine(key: string) {
      const sp = speakers[key];
      const row = document.createElement("div");
      row.className = "tline";
      row.innerHTML =
        '<span class="who" style="background:' +
        sp.color +
        '">' +
        key +
        "</span>" +
        '<span class="txt"><b>' +
        sp.name +
        "</b><span class='body'></span></span>";
      return row;
    }

    function typeLine(row: HTMLElement, text: string): Promise<void> {
      return new Promise((resolve) => {
        const body = row.querySelector(".body") as HTMLElement | null;
        if (!body) return resolve();
        if (reduce) {
          body.textContent = text;
          resolve();
          return;
        }
        const caret = document.createElement("span");
        caret.className = "caret";
        body.after(caret);
        let i = 0;
        const tick = () => {
          if (cancelled) {
            caret.remove();
            return resolve();
          }
          body.textContent = text.slice(0, i);
          i++;
          if (i <= text.length) {
            setTimeout(tick, 18 + Math.random() * 30);
          } else {
            caret.remove();
            resolve();
          }
        };
        tick();
      });
    }

    function wait(ms: number) {
      return new Promise<void>((r) => setTimeout(r, ms));
    }

    async function runLoop() {
      while (!cancelled) {
        if (!tEl) return;
        tEl.innerHTML = "";
        for (const [key, text] of lines) {
          if (cancelled) return;
          const row = makeLine(key);
          tEl.appendChild(row);
          requestAnimationFrame(() => row.classList.add("show"));
          await typeLine(row, text);
          await wait(reduce ? 700 : 450);
          while (tEl.children.length > 3) tEl.removeChild(tEl.firstChild!);
        }
        await wait(2200);
      }
    }
    runLoop();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    document
      .querySelectorAll(".reveal:not(.in)")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const a = e.currentTarget as HTMLAnchorElement;
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y =
        (target as HTMLElement).getBoundingClientRect().top +
        window.scrollY -
        84;
      window.scrollTo({ top: y, behavior: "smooth" });
    };
    const anchors = document.querySelectorAll<HTMLAnchorElement>(
      'a[href^="#"]'
    );
    anchors.forEach((a) => a.addEventListener("click", handler));
    return () =>
      anchors.forEach((a) => a.removeEventListener("click", handler));
  }, []);

  return (
    <>
      {/* Reusable pomelo mascot (geometric) */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <symbol id="pomi" viewBox="0 0 120 120">
          <ellipse
            cx="74"
            cy="16"
            rx="15"
            ry="8"
            fill="#34C77B"
            transform="rotate(-28 74 16)"
          />
          <path
            d="M62 22 q9 -7 22 -9"
            stroke="#1FA862"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="56" y="14" width="5" height="14" rx="2.5" fill="#1FA862" />
          <circle cx="60" cy="70" r="42" fill="#FFD84D" />
          <circle cx="60" cy="70" r="42" fill="url(#pomiShade)" />
          <ellipse
            cx="44"
            cy="52"
            rx="13"
            ry="9"
            fill="#FFF2B8"
            opacity="0.7"
            transform="rotate(-20 44 52)"
          />
          <circle cx="38" cy="80" r="8" fill="#FF8FB0" opacity="0.85" />
          <circle cx="82" cy="80" r="8" fill="#FF8FB0" opacity="0.85" />
          <circle cx="48" cy="68" r="6.5" fill="#2A1B2E" />
          <circle cx="72" cy="68" r="6.5" fill="#2A1B2E" />
          <circle cx="50" cy="66" r="2.2" fill="#fff" />
          <circle cx="74" cy="66" r="2.2" fill="#fff" />
          <path
            d="M50 84 q10 11 20 0"
            stroke="#2A1B2E"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <defs>
            <radialGradient id="pomiShade" cx="35%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#FFE680" />
              <stop offset="62%" stopColor="#FFD84D" stopOpacity="0" />
              <stop offset="100%" stopColor="#F0A500" stopOpacity="0.35" />
            </radialGradient>
          </defs>
        </symbol>
        <symbol id="pomi-mini" viewBox="0 0 40 40">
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
        </symbol>
      </svg>

      {/* NAV */}
      <header className="nav" id="nav" ref={navRef}>
        <div className="wrap nav__in">
          <a className="brand" href="#top" aria-label="PomeloKit home">
            <svg className="brand__mark">
              <use href="#pomi-mini" />
            </svg>
            <span>
              <b>Pomelo</b>
              <i>Kit</i>
            </span>
          </a>
          <nav className="nav__links">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#integrations">Integrations</a>
            <a href="#">Pricing</a>
          </nav>
          <div className="nav__right">
            <a className="nav__signin" href="#">
              Sign in
            </a>
            <a className="btn" href="#download">
              Download app
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero section">
          <div className="blob blob--1"></div>
          <div className="blob blob--2"></div>
          <div className="confetti" aria-hidden="true">
            <span style={{ top: "12%", left: "8%" }}>🍋</span>
            <span style={{ top: "68%", left: "4%", animationDelay: "1.2s" }}>
              🟡
            </span>
            <span style={{ top: "22%", right: "46%", animationDelay: ".6s" }}>
              ✶
            </span>
          </div>
          <div className="wrap hero__grid">
            <div className="hero__text">
              <span className="eyebrow reveal in">
                <span className="dot"></span> Voice AI for every meeting
              </span>
              <h1 className="reveal in d1" style={{ marginTop: "22px" }}>
                Squeeze every drop
                <br />
                out of your{" "}
                <span className="hl">
                  meetings
                  <svg viewBox="0 0 200 18" preserveAspectRatio="none">
                    <path
                      d="M2 13 Q50 4 100 9 T198 6"
                      stroke="#FFC83D"
                      strokeWidth="7"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                .
              </h1>
              <p className="hero__sub reveal in d2">
                PomeloKit records, transcribes, and summarizes every call with
                AI — so you can ditch the frantic note-taking and actually{" "}
                <em>show up</em>. Decisions, action items, and the juicy bits,
                ready before you hang up.
              </p>
              <div className="hero__cta reveal in d2">
                <a className="btn btn--lg" href="#download">
                  Download PomeloKit
                </a>
                <a className="btn btn--ghost btn--lg" href="#how">
                  ▷ &nbsp;See how it works
                </a>
              </div>
              <p className="hero__platforms reveal in d2">
                Free to start <span aria-hidden="true">·</span> iOS, macOS &amp; watchOS
              </p>
              <div className="hero__trust reveal in d3">
                <div className="avatars">
                  <span
                    style={{
                      background: "linear-gradient(135deg,#FF5C8A,#FFC83D)",
                    }}
                  ></span>
                  <span
                    style={{
                      background: "linear-gradient(135deg,#34C77B,#34d0c7)",
                    }}
                  ></span>
                  <span
                    style={{
                      background: "linear-gradient(135deg,#FFC83D,#FF5C8A)",
                    }}
                  ></span>
                  <span
                    style={{
                      background: "linear-gradient(135deg,#7c6cff,#FF5C8A)",
                    }}
                  ></span>
                </div>
                <div>
                  <div className="stars">★★★★★</div>
                  Loved by <b>3,000+</b> founders, consultants &amp; teams who
                  hate taking notes
                </div>
              </div>
            </div>

            <div className="hero__visual reveal in d2">
              <div className="chip-float chip-float--a">
                <span
                  className="ic"
                  style={{
                    background: "color-mix(in srgb,#34C77B 16%,white)",
                  }}
                >
                  ✅
                </span>
                Action items captured
              </div>
              <div className="chip-float chip-float--b">
                <span
                  className="ic"
                  style={{
                    background: "color-mix(in srgb,#FFC83D 22%,white)",
                  }}
                >
                  ⚡
                </span>
                Summary in 8s
              </div>

              <div className="hero__card">
                <div className="recbar">
                  <span className="recdot"></span>
                  <span className="recbar__title">
                    Q3 Roadmap sync · Recording
                  </span>
                  <span
                    className="recbar__time"
                    id="recTime"
                    ref={recTimeRef}
                  >
                    00:00
                  </span>
                </div>
                <div
                  className="wave"
                  id="heroWave"
                  ref={heroWaveRef}
                  aria-hidden="true"
                ></div>
                <div
                  className="transcript"
                  id="heroTranscript"
                  ref={transcriptRef}
                ></div>
              </div>

              <svg className="hero__mascot">
                <use href="#pomi" />
              </svg>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="strip">
          <div className="wrap strip__in">
            <span className="strip__lbl">Captures calls from</span>
            <div className="strip__logos">
              <span className="logo-word">
                <span className="glyph" style={{ background: "#2D8CFF" }}></span>
                Zoom
              </span>
              <span className="logo-word">
                <span className="glyph" style={{ background: "#00897B" }}></span>
                Google&nbsp;Meet
              </span>
              <span className="logo-word">
                <span className="glyph" style={{ background: "#5B5FC7" }}></span>
                Teams
              </span>
              <span className="logo-word">
                <span className="glyph" style={{ background: "#FF5C8A" }}></span>
                Slack&nbsp;huddles
              </span>
              <span className="logo-word">
                <span className="glyph" style={{ background: "#2A1B2E" }}></span>
                In-person
              </span>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how section" id="how">
          <div className="wrap">
            <div className="shead reveal">
              <span className="eyebrow">
                <span className="dot"></span> Three steps, zero notebooks
              </span>
              <h2 style={{ marginTop: "18px" }}>
                From hello to handled
                <br />
                in three squeezes
              </h2>
              <p>
                Tap record, stay in the conversation, and leave with the
                words, decisions, and next steps that matter.
              </p>
            </div>

            <ol className="steps">
              <li className="step" style={{ "--c": "var(--pink)" } as CSSVars}>
                <div className="step__header"><span className="step__no">01</span><span>CAPTURE</span></div>
                <div className="step__viz" aria-label="Example recording screen">
                  <div className="step-preview">
                    <div className="step-preview__bar"><span className="preview-dot" /> New recording</div>
                    <strong>Monday catch-up</strong>
                    <div className="preview-record"><span className="preview-record__button" aria-hidden="true">●</span><span>Ready when you are<small>Just tap record</small></span></div>
                    <div className="preview-devices"><DeviceIcon device="ios" /><DeviceIcon device="macos" /><DeviceIcon device="watchos" /><span>Pick your device</span></div>
                  </div>
                </div>
                <h3>Tap record</h3>
                <p>Open PomeloKit on your iPhone, Mac, or Apple Watch and record your call, catch-up, or next bright idea.</p>
                <span className="step__tag">One tap to get going</span>
              </li>
              <li className="step" style={{ "--c": "var(--green)" } as CSSVars}>
                <div className="step__header"><span className="step__no">02</span><span>TRANSCRIBE</span></div>
                <div className="step__viz" aria-label="Example transcript with speaker labels">
                  <div className="step-preview">
                    <div className="step-preview__bar"><span className="preview-dot" /> Your conversation, in words</div>
                    <div className="preview-wave" aria-hidden="true">{[12, 23, 16, 30, 20, 36, 25, 16, 29, 38, 22, 31, 15, 25, 12].map((height, index) => <i key={index} style={{ height }} />)}</div>
                    <div className="preview-line"><b>Ana</b><span>Let&apos;s launch on the 14th.</span></div>
                    <div className="preview-line"><b>Jordan</b><span>I&apos;ll get the press kit ready.</span></div>
                  </div>
                </div>
                <h3>Be in the moment</h3>
                <p>Put the notebook down. After recording, PomeloKit turns your conversation into a transcript with speaker labels.</p>
                <span className="step__tag">30+ languages, less scribbling</span>
              </li>
              <li className="step" style={{ "--c": "var(--yellow)" } as CSSVars}>
                <div className="step__header"><span className="step__no">03</span><span>TAKE IT FORWARD</span></div>
                <div className="step__viz" aria-label="Example summary with a decision and action item">
                  <div className="step-preview">
                    <div className="step-preview__bar"><span className="preview-dot" /> The juicy bits</div>
                    <strong>Monday catch-up</strong>
                    <div className="preview-summary"><span>DECISION</span><b>Launch on the 14th</b></div>
                    <div className="preview-task"><span aria-hidden="true">✓</span><span>Prepare the press kit<small>Jordan · Next step</small></span></div>
                  </div>
                </div>
                <h3>Leave with a plan</h3>
                <p>Get a clear summary, key decisions, and action items with owners. Share the recap and keep things moving.</p>
                <span className="step__tag">Ready to share</span>
              </li>
            </ol>
          </div>
        </section>

        {/* FEATURES */}
        <section className="section" id="features">
          <div className="wrap">
            <div className="shead reveal">
              <span className="eyebrow">
                <span className="dot"></span> The good stuff
              </span>
              <h2 style={{ marginTop: "18px" }}>
                Everything you need,
                <br />
                nothing you don&apos;t
              </h2>
              <p>
                Three features doing the heavy lifting, so your meetings finally
                pull their weight.
              </p>
            </div>

            <div className="feat">
              {/* F1: recording & transcription */}
              <article
                className="fcard reveal"
                id="recording"
                style={{ "--c": "var(--pink-ink)" } as CSSVars}
              >
                <div className="fcard__text">
                  <span className="fcard__badge">
                    🎙️ Live recording &amp; transcription
                  </span>
                  <h3>Catch every word, label every voice</h3>
                  <p>
                    Crystal-clear recordings with real-time transcription and
                    automatic speaker ID. Search any meeting like it&apos;s a
                    text message.
                  </p>
                  <ul className="fcard__list">
                    <li>
                      <span className="tick">✓</span> Speaker identification,
                      automatically
                    </li>
                    <li>
                      <span className="tick">✓</span> 30+ languages, accents
                      welcome
                    </li>
                    <li>
                      <span className="tick">✓</span> Search across your whole
                      library
                    </li>
                  </ul>
                </div>
                <div className="fcard__viz">
                  <div className="demo">
                    <div className="demo__bar">
                      <span
                        className="d"
                        style={{ background: "var(--pink)" }}
                      ></span>
                      <span
                        className="d"
                        style={{ background: "var(--yellow)" }}
                      ></span>
                      <span
                        className="d"
                        style={{ background: "var(--green)" }}
                      ></span>
                      <span className="t">● REC&nbsp; 12:04</span>
                    </div>
                    <div
                      className="wave"
                      id="featWave"
                      ref={featWaveRef}
                      aria-hidden="true"
                    ></div>
                    <div className="tline">
                      <span
                        className="who"
                        style={{ background: "var(--pink)" }}
                      >
                        AM
                      </span>
                      <span className="txt">
                        <b>Ana M.</b>Let&apos;s lock the launch date for the
                        14th.
                      </span>
                    </div>
                    <div className="tline">
                      <span
                        className="who"
                        style={{ background: "var(--green)" }}
                      >
                        JD
                      </span>
                      <span className="txt">
                        <b>Jordan D.</b>Works for me — I&apos;ll own the press
                        kit.
                      </span>
                    </div>
                  </div>
                </div>
              </article>

              {/* F2: AI summaries */}
              <article
                className="fcard reveal"
                style={{ "--c": "var(--green-ink)" } as CSSVars}
              >
                <div className="fcard__text">
                  <span className="fcard__badge">
                    ⚡ AI summaries &amp; action items
                  </span>
                  <h3>Summaries that write themselves</h3>
                  <p>
                    PomeloKit reads the room and hands you the TL;DR, the
                    decisions, and a tidy to-do list with owners attached. Push
                    it anywhere.
                  </p>
                  <ul className="fcard__list">
                    <li>
                      <span className="tick">✓</span> Decisions &amp; action
                      items, auto-extracted
                    </li>
                    <li>
                      <span className="tick">✓</span> Owners and due dates
                      assigned
                    </li>
                    <li>
                      <span className="tick">✓</span> One-click share to Slack
                      or email
                    </li>
                  </ul>
                </div>
                <div className="fcard__viz">
                  <div className="summary">
                    <div className="summary__h">
                      <span className="ico">⚡</span>
                      <b>Q3 Roadmap sync — recap</b>
                    </div>
                    <p>
                      Team aligned on a Sept&nbsp;14 launch. Press kit and
                      pricing page are the two blockers before sign-off.
                    </p>
                    <div className="summary__sec">Action items</div>
                    <div className="todo done">
                      <span className="box">✓</span>
                      <span className="lbl">Lock launch date — Sept 14</span>
                      <span className="own">Ana</span>
                    </div>
                    <div className="todo open">
                      <span className="box"></span>
                      <span className="lbl">Draft press kit</span>
                      <span className="own">Jordan</span>
                    </div>
                    <div className="todo open">
                      <span className="box"></span>
                      <span className="lbl">Finalize pricing page</span>
                      <span className="own">Priya</span>
                    </div>
                  </div>
                </div>
              </article>

              {/* F3: integrations */}
              <article
                className="fcard reveal"
                id="integrations"
                style={{ "--c": "var(--yellow-ink)" } as CSSVars}
              >
                <div className="fcard__text">
                  <span className="fcard__badge">🔌 Integrations</span>
                  <h3>Plays nice with your stack</h3>
                  <p>
                    Connect the tools you already live in. PomeloKit shows up on
                    the call and drops the recap exactly where your team will
                    see it.
                  </p>
                  <ul className="fcard__list">
                    <li>
                      <span className="tick">✓</span> Auto-join Zoom, Meet &amp;
                      Teams calls
                    </li>
                    <li>
                      <span className="tick">✓</span> Sync notes to Notion,
                      Slack &amp; CRM
                    </li>
                    <li>
                      <span className="tick">✓</span> Calendar-aware, so it
                      never misses
                    </li>
                  </ul>
                </div>
                <div className="fcard__viz">
                  <div className="intg">
                    <div className="intg__cell">
                      <span
                        className="blk"
                        style={{
                          background:
                            "color-mix(in srgb,#2D8CFF 16%,white)",
                          fontSize: "22px",
                        }}
                      >
                        🎥
                      </span>
                      <span className="nm">Zoom</span>
                    </div>
                    <div className="intg__cell">
                      <span
                        className="blk"
                        style={{
                          background:
                            "color-mix(in srgb,#00897B 16%,white)",
                          fontSize: "22px",
                        }}
                      >
                        📹
                      </span>
                      <span className="nm">Meet</span>
                    </div>
                    <div className="intg__cell">
                      <span
                        className="blk"
                        style={{
                          background:
                            "color-mix(in srgb,#5B5FC7 16%,white)",
                          fontSize: "22px",
                        }}
                      >
                        💬
                      </span>
                      <span className="nm">Teams</span>
                    </div>
                    <div className="intg__cell">
                      <span
                        className="blk"
                        style={{
                          background:
                            "color-mix(in srgb,#FF5C8A 16%,white)",
                          fontSize: "22px",
                        }}
                      >
                        📥
                      </span>
                      <span className="nm">Slack</span>
                    </div>
                    <div className="intg__cell">
                      <span
                        className="blk"
                        style={{
                          background:
                            "color-mix(in srgb,#2A1B2E 10%,white)",
                          fontSize: "22px",
                        }}
                      >
                        📓
                      </span>
                      <span className="nm">Notion</span>
                    </div>
                    <div className="intg__cell more">
                      <span
                        className="blk"
                        style={{
                          background: "transparent",
                          fontSize: "20px",
                          color: "var(--green-ink)",
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                        }}
                      >
                        +40
                      </span>
                      <span className="nm">and more</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* DOWNLOAD */}
        <section className="section download" id="download" aria-labelledby="download-title" style={{ paddingTop: 0 }}>
          <div className="wrap" id="cta">
            <div className="cta">
              <div className="download__intro">
                <span className="eyebrow"><span className="dot" /> A little PomeloKit, everywhere</span>
                <h2 id="download-title">Your meetings.<br />Your favorite devices.</h2>
                <p>On your desk, in your pocket, or on your wrist. Pick your device and squeeze more out of every conversation.</p>
              </div>
              <div className="downloads">
                {platforms.map((platform) => (
                  <article className="download-card" key={platform.id} style={{ "--c": platform.color } as CSSVars}>
                    <div className="download-card__top"><span className="download-card__icon"><DeviceIcon device={platform.id} /></span><span className="download-card__system">{platform.system}</span></div>
                    <h3>{platform.name}</h3>
                    <p>{platform.description}</p>
                    <a className={`btn ${platform.button}`} href={APP_STORE_URL} aria-label={`${platform.action} on the App Store`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4" /></svg>
                      {platform.action}
                    </a>
                    <span className="download-card__store">Available on the App Store</span>
                  </article>
                ))}
              </div>
              <p className="cta__fine">Free to start · In-app purchases available</p>
              <p className="download__watch-note">For Apple Watch, open the App Store on your watch and search for PomeloKit, or use the link above.</p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap">
          <div className="foot__top">
            <div className="foot__brand">
              <a className="brand" href="#top">
                <svg className="brand__mark">
                  <use href="#pomi-mini" />
                </svg>
                <span>
                  <b>Pomelo</b>
                  <i>Kit</i>
                </span>
              </a>
              <p>
                Voice AI that records, transcribes, and summarizes your meetings
                — so you never take notes again.
              </p>
            </div>
            <div className="foot__cols">
              <div className="foot__col">
                <h5>Product</h5>
                <a href="#features">Features</a>
                <a href="#how">How it works</a>
                <a href="#integrations">Integrations</a>
                <a href="#">Pricing</a>
                <a href="#download">Download app</a>
                <a href="/brand">Brand identity</a>
              </div>
              <div className="foot__col">
                <h5>Legal</h5>
                <a href="/privacy">Privacy</a>
                <a href="/terms">Terms</a>
              </div>
            </div>
          </div>
          <div className="foot__bottom">
            <span>© 2026 MOE RESEARCH Co., Ltd. — PomeloKit. Squeezed with care.</span>
            <span>🍊 Made for people who&apos;d rather be in the conversation.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
