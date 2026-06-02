"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import "./brand.css";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

export default function BrandPage() {
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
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
      if (!id || id.length < 2 || !id.startsWith("#")) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y =
        (target as HTMLElement).getBoundingClientRect().top +
        window.scrollY -
        82;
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
      {/* SVG DEFS: mascot + logo marks */}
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
          <rect x="56" y="14" width="5" height="14" rx="2.5" fill="#1FA862" />
          <circle cx="60" cy="70" r="42" fill="#FFD84D" />
          <ellipse
            cx="44"
            cy="52"
            rx="13"
            ry="9"
            fill="#FFF2B8"
            opacity=".7"
            transform="rotate(-20 44 52)"
          />
          <circle cx="38" cy="80" r="8" fill="#FF8FB0" opacity=".85" />
          <circle cx="82" cy="80" r="8" fill="#FF8FB0" opacity=".85" />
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
            opacity=".75"
            transform="rotate(-20 13 17)"
          />
          <circle cx="14" cy="27" r="3" fill="#FF8FB0" opacity=".9" />
          <circle cx="26" cy="27" r="3" fill="#FF8FB0" opacity=".9" />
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

        {/* CONCEPT 2: citrus cross-section + soundwave */}
        <symbol id="mk-soundcitrus" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="#FFC83D" />
          <circle cx="60" cy="60" r="40" fill="#FFF1C2" />
          <g stroke="#FFC83D" strokeWidth="5" strokeLinecap="round">
            <line x1="60" y1="60" x2="60" y2="24" />
            <line x1="60" y1="60" x2="96" y2="60" />
            <line x1="60" y1="60" x2="60" y2="96" />
            <line x1="60" y1="60" x2="24" y2="60" />
            <line x1="60" y1="60" x2="85" y2="35" />
            <line x1="60" y1="60" x2="85" y2="85" />
            <line x1="60" y1="60" x2="35" y2="85" />
            <line x1="60" y1="60" x2="35" y2="35" />
          </g>
          <g fill="#E13C6E">
            <rect x="48" y="50" width="6" height="20" rx="3" />
            <rect x="57" y="42" width="6" height="36" rx="3" />
            <rect x="66" y="52" width="6" height="16" rx="3" />
          </g>
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#F0A500"
            strokeWidth="4"
          />
        </symbol>

        {/* CONCEPT 3: speech-bubble pomelo */}
        <symbol id="mk-bubble" viewBox="0 0 120 120">
          <path
            d="M60 18 a42 42 0 1 1 -26 75 l-16 9 5 -18 A42 42 0 0 1 60 18Z"
            fill="#FF5C8A"
          />
          <circle cx="60" cy="58" r="26" fill="#FFC83D" />
          <g stroke="#F0A500" strokeWidth="3" strokeLinecap="round">
            <line x1="60" y1="58" x2="60" y2="36" />
            <line x1="60" y1="58" x2="82" y2="58" />
            <line x1="60" y1="58" x2="60" y2="80" />
            <line x1="60" y1="58" x2="38" y2="58" />
          </g>
          <circle cx="60" cy="58" r="6" fill="#34C77B" />
        </symbol>

        {/* CONCEPT 4: PK monogram squircle */}
        <symbol id="mk-monogram" viewBox="0 0 120 120">
          <rect x="8" y="8" width="104" height="104" rx="30" fill="#2A1B2E" />
          <text
            x="60"
            y="80"
            fontFamily="Fredoka, sans-serif"
            fontWeight="600"
            fontSize="58"
            fill="#FFC83D"
            textAnchor="middle"
          >
            P<tspan fill="#FF5C8A">k</tspan>
          </text>
          <circle cx="84" cy="36" r="7" fill="#34C77B" />
        </symbol>

        {/* CONCEPT 5: the dotted 'o' pomelo wordmark glyph */}
        <symbol id="mk-zest" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="#FF5C8A"
            strokeWidth="9"
          />
          <circle cx="60" cy="60" r="28" fill="#FFC83D" />
          <path
            d="M60 60 m-28 0 a28 28 0 0 1 56 0Z"
            fill="#FFD84D"
          />
          <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85">
            <line x1="60" y1="60" x2="60" y2="34" />
            <line x1="60" y1="60" x2="84" y2="60" />
            <line x1="60" y1="60" x2="36" y2="60" />
          </g>
          <ellipse
            cx="74"
            cy="14"
            rx="11"
            ry="6"
            fill="#34C77B"
            transform="rotate(-28 74 14)"
          />
        </symbol>

        {/* CONCEPT 6: badge / roundel */}
        <symbol id="mk-badge" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="#FFF6E9" />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#2A1B2E"
            strokeWidth="3"
          />
          <circle
            cx="60"
            cy="60"
            r="44"
            fill="none"
            stroke="#2A1B2E"
            strokeWidth="1.5"
            strokeDasharray="2 4"
          />
          <circle cx="60" cy="58" r="22" fill="#FFC83D" />
          <ellipse
            cx="50"
            cy="50"
            rx="7"
            ry="5"
            fill="#FFF2B8"
            opacity=".8"
            transform="rotate(-20 50 50)"
          />
          <circle cx="53" cy="58" r="3.4" fill="#2A1B2E" />
          <circle cx="67" cy="58" r="3.4" fill="#2A1B2E" />
          <path
            d="M53 66 q7 6 14 0"
            stroke="#2A1B2E"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse
            cx="72"
            cy="34"
            rx="8"
            ry="4.5"
            fill="#34C77B"
            transform="rotate(-28 72 34)"
          />
          <text
            x="60"
            y="98"
            fontFamily="Fredoka, sans-serif"
            fontWeight="600"
            fontSize="11"
            letterSpacing="2"
            fill="#2A1B2E"
            textAnchor="middle"
          >
            VOICE · AI
          </text>
        </symbol>
      </svg>

      {/* NAV */}
      <header className="bnav" id="bnav" ref={navRef}>
        <div className="wrap bnav__in">
          <a className="brand" href="#top" aria-label="PomeloKit">
            <svg className="brand__mark">
              <use href="#pomi-mini" />
            </svg>
            <span>
              <b>Pomelo</b>
              <i>Kit</i>
            </span>
          </a>
          <nav className="bnav__links">
            <a href="#logos">Logos</a>
            <a href="#lockups">Lockups</a>
            <a href="#color">Color</a>
            <a href="#type">Type</a>
            <a href="#mascot">Mascot</a>
            <a href="#voice">Voice</a>
          </nav>
          <Link className="btn" href="/">
            ← Back to site
          </Link>
        </div>
      </header>

      <main id="top">
        {/* COVER */}
        <section className="cover">
          <div className="blob blob--1"></div>
          <div className="blob blob--2"></div>
          <div className="wrap cover__grid">
            <div>
              <span className="eyebrow">
                <span className="dot"></span> Brand Identity · v1.0 · 2026
              </span>
              <h1 style={{ marginTop: "20px" }}>
                The <span className="tint">PomeloKit</span> brand book
              </h1>
              <p className="cover__lead">
                Everything that makes PomeloKit feel like PomeloKit — six logo
                directions to choose from, the citrus palette, type, our mascot
                Pomi, and the cheeky voice that ties it together.
              </p>
              <div className="cover__meta">
                <div>
                  <b>Personality</b>Playful · warm · sharp
                </div>
                <div>
                  <b>Category</b>Voice AI for meetings
                </div>
                <div>
                  <b>Flavor</b>Juicy citrus
                </div>
              </div>
            </div>
            <div className="cover__art">
              <div className="cover__disc">
                <svg viewBox="0 0 120 120">
                  <use href="#pomi" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* 01 LOGO DIRECTIONS */}
        <section className="sec sec--alt" id="logos">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">01 — LOGO DIRECTIONS</span>
              <h2>Six ways to wear the peel</h2>
              <p>
                A spread of directions from friendly mascot to clean monogram.
                Tap me whenever you&apos;ve got a favorite and I&apos;ll build
                out the full system around it — right now everything is built
                on Direction 01.
              </p>
            </div>

            <div className="logogrid">
              <div className="logocard reveal">
                <span className="logocard__no">01</span>
                <div className="logocard__stage">
                  <svg viewBox="0 0 120 120">
                    <use href="#pomi" />
                  </svg>
                </div>
                <h3>Pomi, the mascot</h3>
                <p>
                  The full character — maximum warmth and personality. Great
                  for app icons, stickers, and social.
                </p>
                <span className="logocard__tag tag-pick">● In use today</span>
              </div>

              <div className="logocard reveal">
                <span className="logocard__no">02</span>
                <div className="logocard__stage">
                  <svg viewBox="0 0 120 120">
                    <use href="#mk-soundcitrus" />
                  </svg>
                </div>
                <h3>Sound-section</h3>
                <p>
                  A citrus cross-section whose segments radiate like a sound
                  wave. Smart, ownable, says &ldquo;voice + fruit&rdquo;
                  instantly.
                </p>
                <span className="logocard__tag tag-alt">Concept</span>
              </div>

              <div className="logocard reveal">
                <span className="logocard__no">03</span>
                <div className="logocard__stage">
                  <svg viewBox="0 0 120 120">
                    <use href="#mk-bubble" />
                  </svg>
                </div>
                <h3>Say-it bubble</h3>
                <p>
                  A speech bubble cradling a pomelo slice — the conversation
                  made literal. Friendly and chat-native.
                </p>
                <span className="logocard__tag tag-alt">Concept</span>
              </div>

              <div className="logocard reveal">
                <span className="logocard__no">04</span>
                <div className="logocard__stage">
                  <svg viewBox="0 0 120 120">
                    <use href="#mk-monogram" />
                  </svg>
                </div>
                <h3>PK monogram</h3>
                <p>
                  A confident squircle mark for when you need to scale down
                  hard — favicons, avatars, embossing.
                </p>
                <span className="logocard__tag tag-alt">Concept</span>
              </div>

              <div className="logocard reveal">
                <span className="logocard__no">05</span>
                <div className="logocard__stage">
                  <svg viewBox="0 0 120 120">
                    <use href="#mk-zest" />
                  </svg>
                </div>
                <h3>The Zest &lsquo;O&rsquo;</h3>
                <p>
                  An abstract sliced-pomelo ring that can drop in as the
                  &ldquo;o&rdquo; in Pomelo. Geometric and grown-up.
                </p>
                <span className="logocard__tag tag-alt">Concept</span>
              </div>

              <div className="logocard reveal">
                <span className="logocard__no">06</span>
                <div className="logocard__stage">
                  <svg viewBox="0 0 120 120">
                    <use href="#mk-badge" />
                  </svg>
                </div>
                <h3>Heritage badge</h3>
                <p>
                  A roundel emblem with Pomi at the center — perfect for swag,
                  packaging, and &ldquo;established&rdquo; moments.
                </p>
                <span className="logocard__tag tag-alt">Concept</span>
              </div>
            </div>
          </div>
        </section>

        {/* 02 LOCKUPS */}
        <section className="sec" id="lockups">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">02 — LOCKUPS</span>
              <h2>The primary lockup, every which way</h2>
              <p>
                Built on Direction 01. Horizontal is the hero; reach for
                stacked, icon-only, or monochrome when space or context demands.
              </p>
            </div>

            <div className="lockgrid">
              <div className="lockcard reveal">
                <div className="lockcard__stage">
                  <svg viewBox="0 0 300 80">
                    <use
                      href="#pomi-mini"
                      x="0"
                      y="20"
                      width="40"
                      height="40"
                    />
                    <text
                      x="56"
                      y="52"
                      fontFamily="Fredoka,sans-serif"
                      fontWeight="600"
                      fontSize="34"
                      fill="#2A1B2E"
                    >
                      Pomelo<tspan fill="#E13C6E">Kit</tspan>
                    </text>
                  </svg>
                </div>
                <div className="lockcard__label">
                  <b>Horizontal</b>
                  <span>Primary · default</span>
                </div>
              </div>

              <div className="lockcard reveal">
                <div className="lockcard__stage">
                  <svg viewBox="0 0 200 120">
                    <use
                      href="#pomi-mini"
                      x="80"
                      y="6"
                      width="40"
                      height="40"
                    />
                    <text
                      x="100"
                      y="86"
                      fontFamily="Fredoka,sans-serif"
                      fontWeight="600"
                      fontSize="30"
                      fill="#2A1B2E"
                      textAnchor="middle"
                    >
                      Pomelo<tspan fill="#E13C6E">Kit</tspan>
                    </text>
                  </svg>
                </div>
                <div className="lockcard__label">
                  <b>Stacked</b>
                  <span>Tight / square spaces</span>
                </div>
              </div>

              <div className="lockcard reveal">
                <div className="lockcard__stage dark">
                  <svg viewBox="0 0 300 80">
                    <use
                      href="#pomi-mini"
                      x="0"
                      y="20"
                      width="40"
                      height="40"
                    />
                    <text
                      x="56"
                      y="52"
                      fontFamily="Fredoka,sans-serif"
                      fontWeight="600"
                      fontSize="34"
                      fill="#FFFDF8"
                    >
                      Pomelo<tspan fill="#FF8FB0">Kit</tspan>
                    </text>
                  </svg>
                </div>
                <div className="lockcard__label">
                  <b>On dark</b>
                  <span>Ink background</span>
                </div>
              </div>

              <div className="lockcard reveal">
                <div className="lockcard__stage zest">
                  <svg viewBox="0 0 300 80">
                    <use
                      href="#pomi-mini"
                      x="0"
                      y="20"
                      width="40"
                      height="40"
                    />
                    <text
                      x="56"
                      y="52"
                      fontFamily="Fredoka,sans-serif"
                      fontWeight="600"
                      fontSize="34"
                      fill="#2A1B2E"
                    >
                      Pomelo<tspan fill="#FFFDF8">Kit</tspan>
                    </text>
                  </svg>
                </div>
                <div className="lockcard__label">
                  <b>On zest</b>
                  <span>Yellow background</span>
                </div>
              </div>

              <div className="lockcard reveal">
                <div className="lockcard__stage">
                  <svg viewBox="0 0 120 120">
                    <use href="#pomi-mini" />
                  </svg>
                </div>
                <div className="lockcard__label">
                  <b>Icon only</b>
                  <span>App / avatar / favicon</span>
                </div>
              </div>

              <div className="lockcard reveal">
                <div className="lockcard__stage">
                  <svg viewBox="0 0 300 60">
                    <text
                      x="150"
                      y="44"
                      fontFamily="Fredoka,sans-serif"
                      fontWeight="600"
                      fontSize="40"
                      fill="#2A1B2E"
                      textAnchor="middle"
                    >
                      PomeloKit
                    </text>
                  </svg>
                </div>
                <div className="lockcard__label">
                  <b>Wordmark</b>
                  <span>Mono · one-color use</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 CLEARSPACE & MISUSE */}
        <section className="sec sec--alt">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">03 — USAGE</span>
              <h2>Give it room, keep it juicy</h2>
              <p>A little discipline keeps the brand crisp at every size.</p>
            </div>
            <div className="rulewrap">
              <div className="panel reveal">
                <h4>Clearspace &amp; minimum size</h4>
                <div className="clearbox">
                  <svg viewBox="0 0 300 80">
                    <use
                      href="#pomi-mini"
                      x="0"
                      y="20"
                      width="40"
                      height="40"
                    />
                    <text
                      x="56"
                      y="52"
                      fontFamily="Fredoka,sans-serif"
                      fontWeight="600"
                      fontSize="34"
                      fill="#2A1B2E"
                    >
                      Pomelo<tspan fill="#E13C6E">Kit</tspan>
                    </text>
                    <rect
                      x="-10"
                      y="6"
                      width="270"
                      height="68"
                      fill="none"
                      stroke="#34C77B"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                      rx="8"
                    />
                  </svg>
                </div>
                <p
                  style={{
                    marginTop: "16px",
                    fontSize: "14px",
                    color: "var(--ink-soft)",
                  }}
                >
                  Keep clearspace equal to the height of the pomelo mark on
                  every side. Don&apos;t render the horizontal lockup below{" "}
                  <b>120px</b> wide — switch to the icon instead.
                </p>
              </div>
              <div className="panel reveal">
                <h4>Don&apos;t do this</h4>
                <div className="misuse">
                  <div className="miss">
                    <div className="miss__stage">
                      <svg
                        viewBox="0 0 120 120"
                        style={{ transform: "rotate(18deg)" }}
                      >
                        <use href="#pomi-mini" />
                      </svg>
                    </div>
                    <small>
                      <span className="x">✕</span> Rotate or tilt
                    </small>
                  </div>
                  <div className="miss">
                    <div className="miss__stage">
                      <svg
                        viewBox="0 0 120 120"
                        style={{ filter: "grayscale(1)" }}
                      >
                        <use href="#pomi-mini" />
                      </svg>
                    </div>
                    <small>
                      <span className="x">✕</span> Desaturate
                    </small>
                  </div>
                  <div className="miss">
                    <div className="miss__stage">
                      <svg
                        viewBox="0 0 120 120"
                        style={{ transform: "scaleX(1.6)" }}
                      >
                        <use href="#pomi-mini" />
                      </svg>
                    </div>
                    <small>
                      <span className="x">✕</span> Stretch
                    </small>
                  </div>
                  <div
                    className="miss"
                    style={{
                      background: "#FF5C8A",
                      borderRadius: "12px",
                    }}
                  >
                    <div className="miss__stage">
                      <svg viewBox="0 0 120 120">
                        <use href="#pomi-mini" />
                      </svg>
                    </div>
                    <small>
                      <span className="x">✕</span> Clash backgrounds
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 COLOR */}
        <section className="sec" id="color">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">04 — COLOR</span>
              <h2>The citrus palette</h2>
              <p>
                Three juicy brand colors carry the personality; warm neutrals
                keep it legible. Lead with pink, support with zest and leaf.
              </p>
            </div>

            <div className="palette">
              <div className="swatch reveal">
                <div
                  className="swatch__chip"
                  style={{ background: "#FF5C8A" }}
                >
                  <b style={{ color: "#fff" }}>Pomelo Pink</b>
                </div>
                <div className="swatch__meta">
                  <h5>Pomelo Pink</h5>
                  <div className="swatch__row">
                    <span>HEX</span>
                    <code>#FF5C8A</code>
                  </div>
                  <div className="swatch__row">
                    <span>Deep / shadow</span>
                    <code>#E13C6E</code>
                  </div>
                  <div className="swatch__row">
                    <span>Role</span>
                    <span>Primary · CTAs</span>
                  </div>
                </div>
              </div>
              <div className="swatch reveal">
                <div
                  className="swatch__chip"
                  style={{ background: "#FFC83D" }}
                >
                  <b style={{ color: "#2A1B2E" }}>Zest Yellow</b>
                </div>
                <div className="swatch__meta">
                  <h5>Zest Yellow</h5>
                  <div className="swatch__row">
                    <span>HEX</span>
                    <code>#FFC83D</code>
                  </div>
                  <div className="swatch__row">
                    <span>Deep / shadow</span>
                    <code>#F0A500</code>
                  </div>
                  <div className="swatch__row">
                    <span>Role</span>
                    <span>Highlights · fun</span>
                  </div>
                </div>
              </div>
              <div className="swatch reveal">
                <div
                  className="swatch__chip"
                  style={{ background: "#34C77B" }}
                >
                  <b style={{ color: "#fff" }}>Leaf Green</b>
                </div>
                <div className="swatch__meta">
                  <h5>Leaf Green</h5>
                  <div className="swatch__row">
                    <span>HEX</span>
                    <code>#34C77B</code>
                  </div>
                  <div className="swatch__row">
                    <span>Deep / shadow</span>
                    <code>#1FA862</code>
                  </div>
                  <div className="swatch__row">
                    <span>Role</span>
                    <span>Success · accents</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="neutrals">
              <div className="neut reveal">
                <div
                  className="neut__chip"
                  style={{ background: "#2A1B2E" }}
                ></div>
                <div className="neut__meta">
                  <b>Ink</b>
                  <code>#2A1B2E</code>
                </div>
              </div>
              <div className="neut reveal">
                <div
                  className="neut__chip"
                  style={{ background: "#6E5C72" }}
                ></div>
                <div className="neut__meta">
                  <b>Ink Soft</b>
                  <code>#6E5C72</code>
                </div>
              </div>
              <div className="neut reveal">
                <div
                  className="neut__chip"
                  style={{ background: "#A395A7" }}
                ></div>
                <div className="neut__meta">
                  <b>Ink Faint</b>
                  <code>#A395A7</code>
                </div>
              </div>
              <div className="neut reveal">
                <div
                  className="neut__chip"
                  style={{ background: "#FFF6E9" }}
                ></div>
                <div className="neut__meta">
                  <b>Cream 2</b>
                  <code>#FFF6E9</code>
                </div>
              </div>
              <div className="neut reveal">
                <div
                  className="neut__chip"
                  style={{
                    background: "#FFFDF8",
                    boxShadow: "inset 0 0 0 1px rgba(42,27,46,.1)",
                  }}
                ></div>
                <div className="neut__meta">
                  <b>Cream</b>
                  <code>#FFFDF8</code>
                </div>
              </div>
            </div>

            <div className="ratio reveal">
              <span
                style={{
                  background: "#FFFDF8",
                  color: "#6E5C72",
                  flex: 6,
                }}
              >
                60% Cream
              </span>
              <span style={{ background: "#FF5C8A", flex: 2.2 }}>
                22% Pink
              </span>
              <span
                style={{ background: "#FFC83D", color: "#2A1B2E", flex: 1.2 }}
              >
                12% Zest
              </span>
              <span style={{ background: "#34C77B", flex: 0.6 }}>6%</span>
            </div>
            <p
              style={{
                marginTop: "12px",
                fontSize: "13.5px",
                color: "var(--ink-faint)",
              }}
            >
              Suggested balance — let the cream breathe, pink leads, zest &amp;
              leaf punctuate.
            </p>
          </div>
        </section>

        {/* 05 TYPE */}
        <section className="sec sec--alt" id="type">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">05 — TYPOGRAPHY</span>
              <h2>Two typefaces, easy chemistry</h2>
              <p>
                Fredoka brings the round, friendly headline energy. Plus Jakarta
                Sans keeps body copy clean and modern.
              </p>
            </div>
            <div className="typegrid">
              <div className="typecard reveal">
                <div className="typecard__name">
                  <h3>Fredoka</h3>
                  <span>Display · headlines</span>
                </div>
                <div className="big">Aa</div>
                <div className="glyphs">A B C D E a b c d e 1 2 3 4 5 &amp; ?</div>
                <div className="weights">
                  <span style={{ fontWeight: 400 }}>Regular</span>
                  <span style={{ fontWeight: 500 }}>Medium</span>
                  <span style={{ fontWeight: 600 }}>Semibold</span>
                  <span style={{ fontWeight: 700 }}>Bold</span>
                </div>
                <div className="scale">
                  <div className="scale__row">
                    <span className="tk">Display</span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 600,
                        fontSize: "34px",
                      }}
                    >
                      Squeeze the day
                    </span>
                  </div>
                  <div className="scale__row">
                    <span className="tk">H2 / 50</span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 600,
                        fontSize: "26px",
                      }}
                    >
                      Section heading
                    </span>
                  </div>
                  <div className="scale__row">
                    <span className="tk">H3 / 25</span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 600,
                        fontSize: "20px",
                      }}
                    >
                      Card title
                    </span>
                  </div>
                </div>
              </div>
              <div className="typecard reveal">
                <div className="typecard__name">
                  <h3>Plus Jakarta Sans</h3>
                  <span>Body · UI</span>
                </div>
                <div
                  className="big"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Aa
                </div>
                <div
                  className="glyphs"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  A B C D E a b c d e 1 2 3 4 5 &amp; ?
                </div>
                <div
                  className="weights"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <span style={{ fontWeight: 400 }}>Regular</span>
                  <span style={{ fontWeight: 500 }}>Medium</span>
                  <span style={{ fontWeight: 600 }}>Semibold</span>
                  <span style={{ fontWeight: 700 }}>Bold</span>
                </div>
                <div className="scale">
                  <div className="scale__row">
                    <span className="tk">Lead / 20</span>
                    <span
                      className="body-spec"
                      style={{ fontSize: "18px" }}
                    >
                      Records, transcribes &amp; summarizes.
                    </span>
                  </div>
                  <div className="scale__row">
                    <span className="tk">Body / 16</span>
                    <span className="body-spec">
                      The juicy bits, ready before you hang up.
                    </span>
                  </div>
                  <div className="scale__row">
                    <span className="tk">Small / 13</span>
                    <span
                      className="body-spec"
                      style={{
                        fontSize: "13px",
                        color: "var(--ink-soft)",
                      }}
                    >
                      Captions, labels &amp; fine print.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 MASCOT */}
        <section className="sec" id="mascot">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">06 — MASCOT</span>
              <h2>Meet Pomi</h2>
              <p>
                Our resident pomelo. Pomi shows up when the brand wants to feel
                human — celebrating wins, guiding onboarding, and waving from
                empty states.
              </p>
            </div>
            <div className="mascot-hero reveal">
              <div className="mascot-hero__art">
                <svg viewBox="0 0 120 120">
                  <use href="#pomi" />
                </svg>
              </div>
              <div>
                <h3>Friendly, never cutesy</h3>
                <p>
                  Pomi is built from simple geometry — one circle, a leaf, two
                  dot eyes and a confident smile. Keep the proportions chunky
                  and the expression warm. Use Pomi as a delightful accent, not
                  on every screen.
                </p>
                <div className="expr">
                  <div className="expr__cell">
                    <svg viewBox="0 0 120 120">
                      <use href="#pomi" />
                    </svg>
                    <b>Happy</b>
                  </div>
                  <div className="expr__cell">
                    <svg viewBox="0 0 120 120">
                      <use href="#pomi" />
                      <circle cx="60" cy="78" r="7" fill="#2A1B2E" />
                    </svg>
                    <b>Talking</b>
                  </div>
                  <div className="expr__cell">
                    <svg viewBox="0 0 120 120">
                      <use href="#pomi" />
                      <path
                        d="M44 66 l8 4 M76 66 l-8 4"
                        stroke="#2A1B2E"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                    <b>Wink</b>
                  </div>
                  <div className="expr__cell">
                    <svg viewBox="0 0 120 120">
                      <use href="#pomi" />
                      <path
                        d="M48 90 q12 -8 24 0"
                        stroke="#2A1B2E"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                    <b>Wow</b>
                  </div>
                  <div className="expr__cell">
                    <svg viewBox="0 0 120 120">
                      <use href="#pomi" />
                      <rect
                        x="40"
                        y="56"
                        width="40"
                        height="10"
                        rx="5"
                        fill="#2A1B2E"
                        opacity=".15"
                      />
                    </svg>
                    <b>Sleepy</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 VOICE */}
        <section className="sec sec--alt" id="voice">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">07 — VOICE &amp; TONE</span>
              <h2>Cheeky, clear, never corny</h2>
              <p>
                We talk like a sharp friend who happens to be great at meetings.
                Confident and warm, with a wink — but we respect the
                reader&apos;s time.
              </p>
            </div>

            <div className="voice">
              <div
                className="voicecard reveal"
                style={{ "--c": "var(--pink)" } as CSSVars}
              >
                <h4>Playful</h4>
                <p>
                  We lean into citrus puns and a light touch — &ldquo;squeeze
                  every drop,&rdquo; &ldquo;the juicy bits.&rdquo; Fun is
                  on-brand; silly is not.
                </p>
              </div>
              <div
                className="voicecard reveal"
                style={{ "--c": "var(--yellow-ink)" } as CSSVars}
              >
                <h4>Clear</h4>
                <p>
                  Short sentences. Plain words. We explain a powerful product
                  simply and never hide behind jargon.
                </p>
              </div>
              <div
                className="voicecard reveal"
                style={{ "--c": "var(--green-ink)" } as CSSVars}
              >
                <h4>Respectful</h4>
                <p>
                  We&apos;re talking to busy founders and consultants. We get
                  to the point and let the product do the bragging.
                </p>
              </div>
            </div>

            <div className="saywrap">
              <div className="saycard do reveal">
                <h5>✅ Say this</h5>
                <ul>
                  <li>
                    &ldquo;Ditch the frantic note-taking and actually show
                    up.&rdquo;
                  </li>
                  <li>&ldquo;Your recap&apos;s ready before you stand up.&rdquo;</li>
                  <li>&ldquo;Catch every word, label every voice.&rdquo;</li>
                </ul>
              </div>
              <div className="saycard dont reveal">
                <h5>🚫 Not this</h5>
                <ul>
                  <li>
                    &ldquo;Leverage AI-powered synergies to optimize meeting
                    outcomes.&rdquo;
                  </li>
                  <li>
                    &ldquo;The world&apos;s #1 best revolutionary meeting tool
                    ever!!!&rdquo;
                  </li>
                  <li>
                    &ldquo;Utilize our solution to action your
                    deliverables.&rdquo;
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 08 STICKERS / PATTERN */}
        <section className="sec">
          <div className="wrap">
            <div className="sec__head reveal">
              <span className="sec__num">08 — EXTRAS</span>
              <h2>Stickers &amp; pattern kit</h2>
              <p>
                The fun layer — for swag, social, and empty states. Chunky
                pills, slight tilts, citrus motifs.
              </p>
            </div>
            <div className="stickerwrap">
              <div className="pattern reveal">
                <svg viewBox="0 0 120 120">
                  <use href="#pomi" />
                </svg>
              </div>
              <div className="stickerset reveal">
                <span
                  className="sticker"
                  style={
                    {
                      background: "#FF5C8A",
                      "--rot": "-4deg",
                    } as CSSVars
                  }
                >
                  🍊 Squeeze the day
                </span>
                <span
                  className="sticker"
                  style={
                    {
                      background: "#34C77B",
                      "--rot": "3deg",
                    } as CSSVars
                  }
                >
                  ✅ Handled
                </span>
                <span
                  className="sticker"
                  style={
                    {
                      background: "#FFC83D",
                      color: "#2A1B2E",
                      "--rot": "-2deg",
                    } as CSSVars
                  }
                >
                  ⚡ Recap in 8s
                </span>
                <span
                  className="sticker"
                  style={
                    {
                      background: "#2A1B2E",
                      "--rot": "5deg",
                    } as CSSVars
                  }
                >
                  🎙️ Always listening
                </span>
                <span
                  className="sticker"
                  style={
                    {
                      background: "#E13C6E",
                      "--rot": "-3deg",
                    } as CSSVars
                  }
                >
                  No more notes
                </span>
                <span
                  className="sticker"
                  style={
                    {
                      background: "#1FA862",
                      "--rot": "2deg",
                    } as CSSVars
                  }
                >
                  Juicy summaries
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bfoot">
        <div className="wrap bfoot__in">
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
            PomeloKit Brand Identity · v1.0 · © 2026 MOE RESEARCH Co., Ltd. ·
            Squeezed with care
          </p>
        </div>
      </footer>
    </>
  );
}
