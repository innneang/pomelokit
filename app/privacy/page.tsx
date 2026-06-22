import type { Metadata } from "next";
import LegalChrome from "../_components/LegalChrome";

export const metadata: Metadata = {
  title: "Privacy Policy — PomeloKit",
  description:
    "How PomeloKit collects, uses, shares, and protects your information, including the audio you record and the transcripts and summaries we generate.",
};

const UPDATED = "June 23, 2026";

const toc = [
  { id: "intro", label: "Introduction" },
  { id: "collect", label: "Information we collect" },
  { id: "use", label: "How we use your information" },
  { id: "ai-processing", label: "AI processing and service providers" },
  { id: "share", label: "How we share information" },
  { id: "retention", label: "Data retention" },
  { id: "security", label: "How we protect your information" },
  { id: "rights", label: "Your rights and choices" },
  { id: "recording", label: "Recordings and the rights of others" },
  { id: "transfers", label: "International data transfers" },
  { id: "children", label: "Children's privacy" },
  { id: "links", label: "Third-party links and services" },
  { id: "changes", label: "Changes to this policy" },
  { id: "contact", label: "Contact us" },
];

export default function PrivacyPage() {
  return (
    <LegalChrome
      title="Privacy Policy"
      updated={UPDATED}
      intro="This Privacy Policy explains how MOE RESEARCH Co., Ltd. collects, uses, shares, and protects your information when you use PomeloKit — including the audio you record and the transcripts and summaries we generate from it."
      toc={toc}
    >
      <section id="intro">
        <h2>Introduction</h2>
        <p>
          PomeloKit is operated by MOE RESEARCH Co., Ltd. (&ldquo;PomeloKit,&rdquo;
          &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), which is the
          controller of the personal information described here. This policy
          applies to the PomeloKit mobile, watch, desktop, and web applications
          and related services. By using PomeloKit, you acknowledge the
          practices described in this policy. It should be read together with
          our <a href="/terms">Terms of Service</a>.
        </p>
      </section>

      <section id="collect">
        <h2>Information we collect</h2>
        <h3>Information you provide</h3>
        <ul>
          <li>
            <strong>Account information</strong> — your name and email address,
            and the sign-in method you choose (Sign in with Apple, Google, or a
            one-time email code).
          </li>
          <li>
            <strong>Recordings and audio</strong> — the audio you capture or
            upload through PomeloKit.
          </li>
          <li>
            <strong>Transcripts, summaries, and notes</strong> — the text and
            highlights generated from your recordings, plus any titles, edits,
            folders, or notes you add.
          </li>
          <li>
            <strong>Support and communications</strong> — messages you send us
            and information you provide when you contact support.
          </li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>
            <strong>Device and app data</strong> — device model, operating
            system, app version, language, and similar technical details.
          </li>
          <li>
            <strong>Usage and log data</strong> — features used, actions taken,
            and diagnostic or crash information that helps us keep the Service
            reliable.
          </li>
        </ul>
        <h3>Information from third parties</h3>
        <ul>
          <li>
            <strong>Sign-in providers</strong> — when you sign in with Apple or
            Google, we receive basic profile information such as your name and
            email, subject to your choices with those providers.
          </li>
          <li>
            <strong>Payments</strong> — subscriptions are processed by the app
            store or payment provider. We receive confirmation of your purchase
            and subscription status, but we do not receive or store your full
            payment-card details.
          </li>
        </ul>
      </section>

      <section id="use">
        <h2>How we use your information</h2>
        <ul>
          <li>
            Provide the core Service — record audio, generate transcripts with
            speaker labels, and produce summaries, action items, and highlights.
          </li>
          <li>Create and manage your account and authenticate you.</li>
          <li>Process subscriptions, billing, and related notifications.</li>
          <li>Provide customer support and respond to your requests.</li>
          <li>
            Maintain, secure, troubleshoot, and improve the Service, including
            with aggregated or de-identified analytics.
          </li>
          <li>
            Detect, prevent, and address fraud, abuse, and security incidents.
          </li>
          <li>
            Comply with legal obligations and enforce our{" "}
            <a href="/terms">Terms of Service</a>.
          </li>
        </ul>
      </section>

      <section id="ai-processing">
        <h2>AI processing and service providers</h2>
        <p>
          To turn your recordings into transcripts and summaries, your audio and
          the text derived from it are processed by trusted service providers
          (sometimes called sub-processors) acting on our behalf and under
          contract. These include providers for:
        </p>
        <ul>
          <li>
            <strong>Cloud hosting and storage</strong> — to store your account,
            recordings, and transcripts securely.
          </li>
          <li>
            <strong>Authentication</strong> — to sign you in and keep your
            account secure.
          </li>
          <li>
            <strong>Speech-to-text and AI</strong> — to transcribe your audio
            and generate summaries, action items, and highlights.
          </li>
        </ul>
        <p>
          We share with these providers only what they need to perform their
          function. We do not sell your recordings or transcripts, and we do not
          permit our AI providers to use the substance of your content to train
          their generally available models. We can provide more detail about our
          current sub-processors on request.
        </p>
      </section>

      <section id="share">
        <h2>How we share information</h2>
        <p>We do not sell your personal information. We share it only:</p>
        <ul>
          <li>
            <strong>With service providers</strong> — as described above, to
            operate the Service.
          </li>
          <li>
            <strong>At your direction</strong> — when you choose to share a
            recording, transcript, or summary, or connect a third-party service.
          </li>
          <li>
            <strong>For legal reasons</strong> — to comply with the law, a valid
            legal request, or to protect the rights, safety, and security of
            users, the public, or PomeloKit.
          </li>
          <li>
            <strong>In a business transfer</strong> — in connection with a
            merger, acquisition, or sale of assets, subject to this policy.
          </li>
          <li>
            <strong>With your consent</strong> — for any other purpose we tell
            you about.
          </li>
        </ul>
      </section>

      <section id="retention">
        <h2>Data retention</h2>
        <p>
          We keep your information for as long as your account is active and as
          needed to provide the Service. You can delete individual recordings
          and transcripts at any time, and you can delete your account to remove
          your content. After deletion, we remove or de-identify your
          information within a reasonable period, except where we must retain
          certain data to meet legal, accounting, or security obligations.
          Residual copies may persist briefly in routine backups before they are
          overwritten.
        </p>
      </section>

      <section id="security">
        <h2>How we protect your information</h2>
        <p>
          We use technical and organizational measures to protect your
          information, including encryption in transit and at rest, access
          controls, and limiting access to personnel who need it. No method of
          transmission or storage is completely secure, so we cannot guarantee
          absolute security, but we work to protect your information and to
          respond promptly to any incident.
        </p>
      </section>

      <section id="rights">
        <h2>Your rights and choices</h2>
        <p>
          Depending on where you live, you may have rights to access, correct,
          delete, export, or restrict the processing of your personal
          information, and to object to certain processing or withdraw consent.
        </p>
        <ul>
          <li>
            <strong>Access and deletion</strong> — manage and delete recordings,
            transcripts, and your account from within the app.
          </li>
          <li>
            <strong>Communications</strong> — opt out of non-essential emails at
            any time.
          </li>
          <li>
            <strong>Regional rights</strong> — if you are in the EEA, the UK,
            California, or another region with privacy laws, you may exercise the
            rights those laws provide, and we will not discriminate against you
            for doing so.
          </li>
        </ul>
        <p>
          To exercise your rights, contact us at{" "}
          <a href="mailto:privacy@pomelokit.com">privacy@pomelokit.com</a>. We
          may need to verify your identity before acting on a request.
        </p>
      </section>

      <section id="recording">
        <h2>Recordings and the rights of others</h2>
        <div className="legal-note">
          <p>
            <strong>You control what you record.</strong> When you record a
            conversation, we process that audio on your behalf and at your
            direction. You are responsible for obtaining any consent the law
            requires and for complying with applicable recording and
            privacy laws.
          </p>
        </div>
        <p>
          If you believe you have been recorded through PomeloKit and have
          questions about your information, please contact the person who made
          the recording, as they control that content. You may also reach us at{" "}
          <a href="mailto:privacy@pomelokit.com">privacy@pomelokit.com</a> and we
          will assist where we reasonably can.
        </p>
      </section>

      <section id="transfers">
        <h2>International data transfers</h2>
        <p>
          PomeloKit is operated from Thailand, and your information may be
          processed and stored in Thailand, the United States, or other
          countries where we or our service providers operate. These countries
          may have data-protection laws that differ from those in your country.
          Where required, we use appropriate safeguards for international
          transfers.
        </p>
      </section>

      <section id="children">
        <h2>Children&rsquo;s privacy</h2>
        <p>
          PomeloKit is not directed to children under 16, and we do not
          knowingly collect personal information from them. If you believe a
          child has provided us information, contact us and we will take
          appropriate steps to delete it.
        </p>
      </section>

      <section id="links">
        <h2>Third-party links and services</h2>
        <p>
          PomeloKit may link to or integrate with third-party services. We are
          not responsible for the privacy practices of those services, and we
          encourage you to review their privacy policies. Information you share
          with a third-party service is governed by that provider&rsquo;s terms.
        </p>
      </section>

      <section id="changes">
        <h2>Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. When we make
          material changes, we will update the &ldquo;Last updated&rdquo; date
          and, where appropriate, provide additional notice. Your continued use
          of PomeloKit after changes take effect means you accept the updated
          policy.
        </p>
      </section>

      <section id="contact">
        <h2>Contact us</h2>
        <p>
          For privacy questions or to exercise your rights, contact us at{" "}
          <a href="mailto:privacy@pomelokit.com">privacy@pomelokit.com</a>.
        </p>
        <p>MOE RESEARCH Co., Ltd. — PomeloKit</p>
      </section>
    </LegalChrome>
  );
}
