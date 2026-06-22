import type { Metadata } from "next";
import LegalChrome from "../_components/LegalChrome";
import "./support.css";

export const metadata: Metadata = {
  title: "Support — PomeloKit",
  description:
    "Get help with PomeloKit — contact support, browse answers to common questions about recording, transcripts, summaries, billing, and your data.",
};

const toc = [
  { id: "contact", label: "Get in touch" },
  { id: "getting-started", label: "Getting started" },
  { id: "recording", label: "Recording & transcription" },
  { id: "ai", label: "Summaries & AI" },
  { id: "billing", label: "Plans & billing" },
  { id: "data", label: "Your data & privacy" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "still-stuck", label: "Still need help?" },
];

export default function SupportPage() {
  return (
    <LegalChrome
      eyebrow="Support"
      title="Help & Support"
      intro="Need a hand getting the most out of PomeloKit? Reach our team directly, or browse the answers below for quick fixes to the questions we hear most."
      toc={toc}
    >
      <section id="contact">
        <h2>Get in touch</h2>
        <div className="support-channels">
          <div className="support-card">
            <span className="support-card__icon" aria-hidden="true">
              ✉️
            </span>
            <h3>Email support</h3>
            <p>
              Questions about your account, a recording, or how something works.
            </p>
            <a href="mailto:support@pomelokit.com">support@pomelokit.com</a>
          </div>
          <div className="support-card">
            <span className="support-card__icon" aria-hidden="true">
              🐛
            </span>
            <h3>Report a bug</h3>
            <p>
              Something not working right? Tell us your device and app version
              and what happened.
            </p>
            <a href="mailto:support@pomelokit.com?subject=Bug%20report">
              support@pomelokit.com
            </a>
          </div>
          <div className="support-card">
            <span className="support-card__icon" aria-hidden="true">
              💡
            </span>
            <h3>Feature request</h3>
            <p>
              Have an idea that would make PomeloKit better? We genuinely read
              every one.
            </p>
            <a href="mailto:support@pomelokit.com?subject=Feature%20request">
              support@pomelokit.com
            </a>
          </div>
        </div>
        <p className="support-hours">
          <span className="dot" /> We aim to reply within one business day,
          Monday to Friday.
        </p>
      </section>

      <section id="getting-started">
        <h2>Getting started</h2>
        <div className="support-faq">
          <div>
            <p className="support-q">How do I create an account?</p>
            <p>
              Open PomeloKit and sign in with Apple, Google, or a one-time code
              sent to your email — there&rsquo;s no separate password to
              remember. Your recordings and transcripts sync to that account.
            </p>
          </div>
          <div>
            <p className="support-q">Which devices does PomeloKit work on?</p>
            <p>
              PomeloKit runs on our mobile, watch, desktop, and web apps. Sign
              in with the same account on each one and your library stays in
              sync across all of them.
            </p>
          </div>
          <div>
            <p className="support-q">How do I make my first recording?</p>
            <p>
              Tap the record button to start capturing audio. When you stop,
              PomeloKit transcribes the conversation with speaker labels and
              generates a summary, action items, and highlights automatically.
            </p>
          </div>
        </div>
      </section>

      <section id="recording">
        <h2>Recording &amp; transcription</h2>
        <div className="legal-note">
          <p>
            <strong>Record responsibly.</strong> You&rsquo;re responsible for
            obtaining any consent the law requires before recording a
            conversation. See our <a href="/terms">Terms of Service</a> for
            details.
          </p>
        </div>
        <div className="support-faq">
          <div>
            <p className="support-q">My audio isn&rsquo;t being captured.</p>
            <p>
              Check that PomeloKit has microphone permission in your device
              settings, that no other app is holding the microphone, and that
              your input isn&rsquo;t muted. Restarting the app usually clears a
              stuck recording session.
            </p>
          </div>
          <div>
            <p className="support-q">Can PomeloKit tell speakers apart?</p>
            <p>
              Yes — transcripts include speaker labels so you can follow who
              said what. Clearer audio and less crosstalk produce more accurate
              labels; you can rename or correct speakers afterward.
            </p>
          </div>
          <div>
            <p className="support-q">Can I record a call or a video meeting?</p>
            <p>
              You can record audio that reaches your device. Quality depends on
              your setup, and you must have the consent the law requires from
              everyone on the call before recording.
            </p>
          </div>
        </div>
      </section>

      <section id="ai">
        <h2>Summaries &amp; AI</h2>
        <div className="support-faq">
          <div>
            <p className="support-q">How accurate are transcripts and summaries?</p>
            <p>
              Transcripts, summaries, action items, and highlights are generated
              automatically and can contain errors or omissions, including
              incorrect speaker attribution. Review the output before relying on
              it — it isn&rsquo;t a certified or verbatim record.
            </p>
          </div>
          <div>
            <p className="support-q">The transcript has mistakes — can I fix them?</p>
            <p>
              You can edit transcripts, titles, and speaker names within the
              app. Cleaner source audio — less background noise and crosstalk —
              gives the best results.
            </p>
          </div>
          <div>
            <p className="support-q">Is my content used to train AI models?</p>
            <p>
              No. We don&rsquo;t sell your recordings or transcripts, and we
              don&rsquo;t permit our AI providers to use the substance of your
              content to train their generally available models. See the{" "}
              <a href="/privacy">Privacy Policy</a> for how your data is
              processed.
            </p>
          </div>
        </div>
      </section>

      <section id="billing">
        <h2>Plans &amp; billing</h2>
        <div className="support-faq">
          <div>
            <p className="support-q">What&rsquo;s included for free?</p>
            <p>
              The free tier includes a limited number of meetings each month.
              Paid plans add more usage and features — you can upgrade whenever
              you&rsquo;re ready.
            </p>
          </div>
          <div>
            <p className="support-q">How do I upgrade or cancel?</p>
            <p>
              Manage your subscription from the app. If you subscribed through
              the Apple App Store, billing, renewals, and cancellations are
              handled in your Apple account settings. You can cancel any time and
              keep access until the end of the current billing period.
            </p>
          </div>
          <div>
            <p className="support-q">How do refunds work?</p>
            <p>
              We don&rsquo;t provide pro-rated refunds except where required by
              law. Purchases made through the App Store are subject to
              Apple&rsquo;s refund process. If something went wrong with a
              charge, email{" "}
              <a href="mailto:support@pomelokit.com">support@pomelokit.com</a>{" "}
              and we&rsquo;ll help.
            </p>
          </div>
        </div>
      </section>

      <section id="data">
        <h2>Your data &amp; privacy</h2>
        <div className="support-faq">
          <div>
            <p className="support-q">How do I delete a recording or my account?</p>
            <p>
              You can delete individual recordings and transcripts at any time,
              and you can delete your entire account from within the app.
              Deleting your account removes your content, subject to the limited
              retention described in our{" "}
              <a href="/privacy">Privacy Policy</a>.
            </p>
          </div>
          <div>
            <p className="support-q">Can I export my recordings and transcripts?</p>
            <p>
              Yes — you can share and export your transcripts and summaries. If
              you need a full copy of your data or want to exercise a privacy
              right, email{" "}
              <a href="mailto:privacy@pomelokit.com">privacy@pomelokit.com</a>.
            </p>
          </div>
          <div>
            <p className="support-q">Who can see my recordings?</p>
            <p>
              Your recordings are private to your account. They&rsquo;re shared
              only when you choose to share them, or with the trusted service
              providers needed to run the Service. Details are in the{" "}
              <a href="/privacy">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </section>

      <section id="troubleshooting">
        <h2>Troubleshooting</h2>
        <p>Hitting a snag? These quick checks resolve most issues:</p>
        <ul>
          <li>
            <strong>Update the app</strong> — make sure you&rsquo;re on the
            latest version from your app store.
          </li>
          <li>
            <strong>Check permissions</strong> — confirm microphone access is
            granted in your device settings.
          </li>
          <li>
            <strong>Check your connection</strong> — transcription and summaries
            need an internet connection to process.
          </li>
          <li>
            <strong>Restart</strong> — closing and reopening the app, or signing
            out and back in, clears most temporary glitches.
          </li>
        </ul>
        <p>
          Still stuck? Send us the details below and we&rsquo;ll dig in with
          you.
        </p>
      </section>

      <section id="still-stuck">
        <h2>Still need help?</h2>
        <p>
          We&rsquo;re a small team and happy to help. Email{" "}
          <a href="mailto:support@pomelokit.com">support@pomelokit.com</a> with
          your device, app version, and a short description of what you&rsquo;re
          seeing — screenshots are welcome — and we&rsquo;ll get back to you.
        </p>
        <p>MOE RESEARCH Co., Ltd. — PomeloKit</p>
      </section>
    </LegalChrome>
  );
}
