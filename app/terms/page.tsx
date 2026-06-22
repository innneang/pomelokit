import type { Metadata } from "next";
import LegalChrome from "../_components/LegalChrome";

export const metadata: Metadata = {
  title: "Terms of Service — PomeloKit",
  description:
    "The terms that govern your use of PomeloKit, the AI voice recorder that records, transcribes, and summarizes your meetings.",
};

const UPDATED = "June 23, 2026";

const toc = [
  { id: "agreement", label: "Agreement to these Terms" },
  { id: "eligibility", label: "Who may use PomeloKit" },
  { id: "account", label: "Your account" },
  { id: "service", label: "The PomeloKit service" },
  { id: "plans", label: "Plans, billing, and free usage" },
  { id: "recording", label: "Recording and consent" },
  { id: "content", label: "Your content" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "ai", label: "AI features and accuracy" },
  { id: "third-party", label: "Third-party services" },
  { id: "ip", label: "Intellectual property" },
  { id: "privacy", label: "Privacy" },
  { id: "termination", label: "Termination" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "indemnity", label: "Indemnification" },
  { id: "changes", label: "Changes to the service and Terms" },
  { id: "law", label: "Governing law and disputes" },
  { id: "general", label: "General terms" },
  { id: "contact", label: "Contact us" },
];

export default function TermsPage() {
  return (
    <LegalChrome
      title="Terms of Service"
      updated={UPDATED}
      intro="These Terms of Service are a binding agreement between you and MOE RESEARCH Co., Ltd. They govern your access to and use of PomeloKit. Please read them carefully — by using PomeloKit, you agree to them."
      toc={toc}
    >
      <section id="agreement">
        <h2>Agreement to these Terms</h2>
        <p>
          PomeloKit (the &ldquo;Service&rdquo;) is provided by MOE RESEARCH Co.,
          Ltd. (&ldquo;PomeloKit,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
          &ldquo;our&rdquo;). These Terms of Service (the &ldquo;Terms&rdquo;)
          apply to the PomeloKit mobile, watch, desktop, and web applications,
          and to any related websites, software, and features we offer.
        </p>
        <p>
          By creating an account, downloading the app, or otherwise using the
          Service, you confirm that you have read, understood, and agree to be
          bound by these Terms and by our{" "}
          <a href="/privacy">Privacy Policy</a>. If you do not agree, please do
          not use PomeloKit. If you are using PomeloKit on behalf of an
          organization, you represent that you have authority to bind that
          organization to these Terms.
        </p>
      </section>

      <section id="eligibility">
        <h2>Who may use PomeloKit</h2>
        <p>
          You must be at least 16 years old (or the age of digital consent in
          your country, if higher) to use PomeloKit. By using the Service, you
          represent that you meet this requirement and that you are not barred
          from using the Service under the laws of your jurisdiction.
        </p>
      </section>

      <section id="account">
        <h2>Your account</h2>
        <p>
          You can sign in to PomeloKit using Sign in with Apple, Google, or a
          one-time email code. You are responsible for keeping your account
          credentials and devices secure and for all activity that occurs under
          your account.
        </p>
        <ul>
          <li>Provide accurate information and keep it up to date.</li>
          <li>
            Do not share your account or let others access the Service through
            it.
          </li>
          <li>
            Notify us promptly at{" "}
            <a href="mailto:support@pomelokit.com">support@pomelokit.com</a> if
            you believe your account has been compromised.
          </li>
        </ul>
      </section>

      <section id="service">
        <h2>The PomeloKit service</h2>
        <p>
          PomeloKit records audio, generates transcripts with speaker labels,
          and produces AI summaries, action items, and highlights from your
          conversations and meetings. Features may be added, changed, or removed
          over time, and some features may be offered as beta or experimental
          functionality that can behave unpredictably.
        </p>
      </section>

      <section id="plans">
        <h2>Plans, billing, and free usage</h2>
        <p>
          PomeloKit offers a free tier with a limited number of meetings each
          month, as well as paid subscription plans with additional usage and
          features.
        </p>
        <ul>
          <li>
            <strong>Subscriptions.</strong> Paid plans are billed in advance on
            a recurring basis and renew automatically until cancelled. Where you
            purchase through the Apple App Store, billing, renewals, and refunds
            are handled by Apple under its terms.
          </li>
          <li>
            <strong>Cancellation.</strong> You may cancel at any time. Your plan
            remains active until the end of the current billing period, and we
            do not provide pro-rated refunds except where required by law.
          </li>
          <li>
            <strong>Taxes and changes.</strong> Prices may exclude applicable
            taxes. We may change pricing on a going-forward basis with
            reasonable notice.
          </li>
        </ul>
      </section>

      <section id="recording">
        <h2>Recording and consent</h2>
        <div className="legal-note">
          <p>
            <strong>You are responsible for recording lawfully.</strong>{" "}
            Recording, transcribing, and storing conversations is regulated in
            many places. Some jurisdictions require the consent of every
            participant before a conversation may be recorded.
          </p>
          <p>
            Before you record, you must obtain any consent required by the laws
            that apply to you and to the people you are recording, and you must
            comply with all applicable wiretapping, privacy, and data-protection
            laws.
          </p>
        </div>
        <p>
          PomeloKit is a tool that records and processes audio at your
          direction. You — not PomeloKit — decide what to record and who is
          present. You agree not to use the Service to record anyone unlawfully,
          to conduct covert surveillance, or in any way that violates the rights
          of others.
        </p>
      </section>

      <section id="content">
        <h2>Your content</h2>
        <p>
          &ldquo;Your Content&rdquo; means the audio you record and upload, and
          the transcripts, summaries, notes, and other materials generated from
          it or created by you within the Service. As between you and PomeloKit,
          you own Your Content.
        </p>
        <p>
          To operate the Service, you grant us a limited, worldwide,
          non-exclusive license to host, store, process, transmit, transcribe,
          summarize, and display Your Content solely to provide and maintain the
          Service for you, and to do so through the service providers described
          in our <a href="/privacy">Privacy Policy</a>. We do not sell Your
          Content, and we do not use the substance of your recordings or
          transcripts to train generally available AI models. We may use
          aggregated or de-identified data that does not identify you or any
          individual to operate and improve the Service.
        </p>
      </section>

      <section id="acceptable-use">
        <h2>Acceptable use</h2>
        <p>When using PomeloKit, you agree that you will not:</p>
        <ul>
          <li>
            Break the law, infringe intellectual property or privacy rights, or
            record people without the consent the law requires.
          </li>
          <li>
            Upload malware, attempt to gain unauthorized access, or interfere
            with, disrupt, or overload the Service or its infrastructure.
          </li>
          <li>
            Reverse engineer, scrape, or resell the Service, or use it to build
            a competing product, except where this restriction is prohibited by
            law.
          </li>
          <li>
            Use the Service to store or distribute unlawful, harassing, or
            abusive content, or to harm others.
          </li>
          <li>
            Circumvent usage limits, access controls, or any measures we use to
            protect the Service.
          </li>
        </ul>
      </section>

      <section id="ai">
        <h2>AI features and accuracy</h2>
        <p>
          Transcripts, summaries, action items, and other outputs are generated
          automatically by machine-learning systems. They may contain errors,
          omissions, or inaccuracies, including incorrect speaker attribution.
          You should review outputs before relying on them.
        </p>
        <p>
          PomeloKit outputs are not legal, medical, financial, or other
          professional advice, and should not be treated as a verbatim or
          certified record. You are responsible for how you use them.
        </p>
      </section>

      <section id="third-party">
        <h2>Third-party services</h2>
        <p>
          PomeloKit may let you connect or interact with third-party services,
          such as sign-in providers, calendars, and other tools. Your use of
          those services is governed by their own terms and privacy policies. We
          are not responsible for third-party services and do not endorse them,
          and your dealings with them are solely between you and the relevant
          provider.
        </p>
      </section>

      <section id="ip">
        <h2>Intellectual property</h2>
        <p>
          The Service, including its software, design, branding, the
          &ldquo;PomeloKit&rdquo; name, the Pomi mascot, and all related
          intellectual property, is owned by MOE RESEARCH Co., Ltd. or its
          licensors and is protected by law. We grant you a limited, revocable,
          non-transferable license to use the Service for its intended purpose,
          subject to these Terms. All rights not expressly granted are reserved.
        </p>
        <p>
          If you send us feedback or suggestions, you grant us a perpetual,
          royalty-free license to use them without restriction or obligation to
          you.
        </p>
      </section>

      <section id="privacy">
        <h2>Privacy</h2>
        <p>
          Our <a href="/privacy">Privacy Policy</a> explains what information we
          collect, how we use and share it, and the choices and rights you have.
          By using PomeloKit, you acknowledge the practices described there.
        </p>
      </section>

      <section id="termination">
        <h2>Termination</h2>
        <p>
          You may stop using PomeloKit and delete your account at any time. We
          may suspend or terminate your access if you violate these Terms, if
          required by law, or to protect the Service or other users. We may also
          discontinue the Service or any part of it with reasonable notice where
          practicable.
        </p>
        <p>
          On termination, your right to use the Service ends. Sections that by
          their nature should survive — including content ownership, disclaimers,
          limitations of liability, and indemnification — will continue to
          apply.
        </p>
      </section>

      <section id="disclaimers">
        <h2>Disclaimers</h2>
        <p>
          The Service is provided &ldquo;as is&rdquo; and &ldquo;as
          available,&rdquo; without warranties of any kind, whether express or
          implied, including warranties of merchantability, fitness for a
          particular purpose, accuracy, and non-infringement. We do not warrant
          that the Service will be uninterrupted, error-free, secure, or that
          transcripts and summaries will be accurate or complete.
        </p>
      </section>

      <section id="liability">
        <h2>Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, PomeloKit and MOE RESEARCH
          Co., Ltd. will not be liable for any indirect, incidental, special,
          consequential, or punitive damages, or for any loss of profits, data,
          goodwill, or recordings, arising out of or relating to your use of the
          Service. Our total liability for any claim relating to the Service is
          limited to the greater of the amount you paid us for the Service in
          the twelve months before the claim, or USD 100. Some jurisdictions do
          not allow certain limitations, so some of these may not apply to you.
        </p>
      </section>

      <section id="indemnity">
        <h2>Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless MOE RESEARCH Co., Ltd. and
          its officers, employees, and agents from any claims, damages, and
          expenses (including reasonable legal fees) arising from Your Content,
          your use of the Service, your recording of others, or your violation
          of these Terms or any law or third-party right.
        </p>
      </section>

      <section id="changes">
        <h2>Changes to the service and these Terms</h2>
        <p>
          We may update these Terms from time to time. When we make material
          changes, we will update the &ldquo;Last updated&rdquo; date and, where
          appropriate, provide additional notice. Your continued use of
          PomeloKit after changes take effect means you accept the updated
          Terms.
        </p>
      </section>

      <section id="law">
        <h2>Governing law and disputes</h2>
        <p>
          These Terms are governed by the laws of the Kingdom of Thailand,
          without regard to conflict-of-laws rules, and the courts located in
          Thailand will have jurisdiction over any dispute, unless mandatory
          local law in your place of residence provides otherwise. Nothing in
          these Terms limits any consumer-protection rights you may have that
          cannot be waived by agreement.
        </p>
      </section>

      <section id="general">
        <h2>General terms</h2>
        <ul>
          <li>
            <strong>Entire agreement.</strong> These Terms and the Privacy
            Policy are the entire agreement between you and us regarding the
            Service.
          </li>
          <li>
            <strong>Severability.</strong> If any provision is found
            unenforceable, the rest remains in effect.
          </li>
          <li>
            <strong>No waiver.</strong> Our failure to enforce a provision is
            not a waiver of it.
          </li>
          <li>
            <strong>Assignment.</strong> You may not assign these Terms without
            our consent; we may assign them in connection with a merger,
            acquisition, or sale of assets.
          </li>
        </ul>
      </section>

      <section id="contact">
        <h2>Contact us</h2>
        <p>
          Questions about these Terms? Reach us at{" "}
          <a href="mailto:legal@pomelokit.com">legal@pomelokit.com</a> or{" "}
          <a href="mailto:support@pomelokit.com">support@pomelokit.com</a>.
        </p>
        <p>MOE RESEARCH Co., Ltd. — PomeloKit</p>
      </section>
    </LegalChrome>
  );
}
