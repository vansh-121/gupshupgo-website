import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import SiteShell from "@/components/layout/SiteShell";
import SEOHead from "@/components/seo/SEOHead";

/**
 * Privacy policy route, migrated onto the Nova token layer (Req 2.1, 3, 4, 6, 7).
 *
 * The `<h1>` carries the 48px h2 composite rather than the 68px h1 composite:
 * the tag is the document's single level-1 heading, but 68px is a display size
 * and reads wrong at the top of a legal document. Body copy runs at
 * `leading-140`, the loosest permitted line-height (Req 6.10), because dense
 * legal prose needs the extra leading.
 *
 * No scroll reveals here on purpose — policy text must never sit behind a JS
 * gate.
 */
export default function PrivacyPolicy() {
  return (
    <SiteShell>
      <SEOHead
        title="Privacy Policy — GupShupGo | How We Protect Your Data"
        description="See how GupShupGo protects your data with Signal-protocol end-to-end encryption, local vault storage, and zero message tracking on Android."
        canonicalPath="/privacy"
      />

      <PageContainer measure={809}>
        <Link
          to="/"
          className="mb-40px inline-flex items-center gap-8px text-14 leading-140 text-ink-secondary transition-standard hover:text-ink-high"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <h1 className="mb-8px text-h2-xs font-medium text-ink-high bp480:text-h2-sm bp810:text-h2">
          Privacy Policy
        </h1>

        <p className="mb-48px text-14 leading-140 text-ink-secondary">Last Updated: December 14, 2026</p>

        <div className="space-y-40px text-16 leading-140 text-ink-secondary">
          <Section title="1. Introduction">
            <p>
              GupShupGo ("we", "our", or "us") is an open-source Flutter communication application for Android. This Privacy Policy explains how we collect, use, store, and protect your personal information when you use the GupShupGo mobile application ("App") and website.
            </p>
            <p>
              By using GupShupGo, you agree to the terms outlined in this Privacy Policy. If you do not agree, please discontinue use of the App.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">2.1 Information You Provide</h3>
            <ul className="list-disc space-y-4px pl-20px">
              <li><strong className="font-medium text-ink-high">Phone Number:</strong> Used for OTP or carrier-verified authentication via Firebase.</li>
              <li><strong className="font-medium text-ink-high">Display Name &amp; Profile Photo:</strong> Shown to other users within the app (and on your optional public profile link if you share it).</li>
              <li><strong className="font-medium text-ink-high">Messages &amp; Media:</strong> Text messages, voice notes, photos, videos, and files are end-to-end encrypted on your device using the Signal protocol before transmission.</li>
              <li><strong className="font-medium text-ink-high">Moments (Status Updates):</strong> Text, images, or videos you post as 24-hour Moments.</li>
              <li><strong className="font-medium text-ink-high">Optional Gup AI Prompts:</strong> Messages you send directly in the separate Gup AI thread, or specific voice notes / chat excerpts you explicitly choose to transcribe or summarise after granting in-app AI consent. Your end-to-end encrypted conversations are never read by Gup AI automatically.</li>
            </ul>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">2.2 Information Collected Automatically</h3>
            <ul className="list-disc space-y-4px pl-20px">
              <li><strong className="font-medium text-ink-high">Device Token (FCM):</strong> Used to deliver push notifications for incoming calls and messages.</li>
              <li><strong className="font-medium text-ink-high">Online/Offline Status:</strong> Updated in real-time to allow other users to see your availability (subject to your privacy settings).</li>
              <li><strong className="font-medium text-ink-high">Call Logs:</strong> Type of call, duration, timestamp, and call status are stored per user.</li>
              <li><strong className="font-medium text-ink-high">Read Receipts:</strong> Message delivery and read timestamps are stored to display seen/delivered indicators (configurable in Settings).</li>
              <li><strong className="font-medium text-ink-high">Subscription &amp; Purchase Verification Records:</strong> When you purchase GupShupGo Pro (Weekly, Monthly, Yearly, or Founder Lifetime) or optional one-time add-on packs via Google Play Billing, we store your entitlement status, product ID, expiry/renewal state, and a cryptographic hash of your Google Play purchase token to verify purchases, sync renewals or refunds, and prevent duplicate redemptions. We never see or store your credit card, UPI, or bank details — Google Play processes all payments.</li>
              <li><strong className="font-medium text-ink-high">Advertising &amp; Consent Signals (Free Tier):</strong> On the free tier, Google AdMob may collect device identifiers and ad interaction data in accordance with your regional consent choices managed through Google's User Messaging Platform (UMP). GupShupGo Pro removes all ads across the app.</li>
            </ul>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">2.3 Media &amp; Files</h3>
            <ul className="list-disc space-y-4px pl-20px">
              <li>Encrypted images, videos, voice notes, and files you share in chats are uploaded to Firebase Storage and linked within Firestore messages.</li>
              <li>Moments media is stored in Firebase Storage and automatically expires after 24 hours.</li>
            </ul>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">2.4 Guest Login</h3>
            <p>If you sign in as a Guest, Firebase creates an anonymous UID. No phone number or personal data is collected in this mode.</p>
          </Section>

          <Section title="3. How We Use Your Information">
            <ul className="list-disc space-y-4px pl-20px">
              <li>Authenticate your identity and maintain your active device sessions.</li>
              <li>Deliver encrypted messages, calls, Moments, and push notifications to you and your recipients.</li>
              <li>Display your profile, online presence, Gup Arcade stats, and Moments according to your privacy settings.</li>
              <li>Enable real-time audio/video communication and screen sharing via Agora RTC Engine.</li>
              <li>Process optional Gup AI queries, voice-note transcriptions, and Catch-Up summaries only when you explicitly invoke them.</li>
              <li>Verify and maintain GupShupGo Pro subscriptions, Founder Lifetime passes, add-on credit packs, and server-verified rewarded-ad unlocks.</li>
              <li>Display ads on the free tier (respecting your UMP privacy consent) so core messaging stays free for everyone.</li>
              <li>Provide technical support and resolve billing or delivery issues.</li>
            </ul>
            <p className="mt-12px">We <strong className="font-medium text-ink-high">NEVER</strong> sell your personal data, and we <strong className="font-medium text-ink-high">NEVER</strong> read your end-to-end encrypted messages, contacts, or Vault contents for advertising or profiling.</p>
          </Section>

          <Section title="4. Third-Party Services">
            <p>GupShupGo integrates the following third-party services:</p>
            <ul className="mt-8px list-disc space-y-4px pl-20px">
              <li><strong className="font-medium text-ink-high">Firebase (Google LLC)</strong> — Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, Cloud Messaging (FCM), Remote Config, Crashlytics, and Performance Monitoring.</li>
              <li><strong className="font-medium text-ink-high">Google Play Billing (Google LLC)</strong> — Payment processing, subscription management, free trials, and refund handling for GupShupGo Pro and add-on packs.</li>
              <li><strong className="font-medium text-ink-high">Google AdMob &amp; UMP Consent (Google LLC)</strong> — Banner, native, interstitial, and optional rewarded ads on the free tier of the Android app, governed by your regional privacy consent preferences. Disabled automatically for GupShupGo Pro members.</li>
              <li>
                <strong className="font-medium text-ink-high">Google AdSense &amp; Website Advertising Cookies (Google LLC)</strong> — On the GupShupGo website (<code className="text-12 font-mono">www.gupshupgo.app</code>), third-party vendors, including Google, may use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this site and/or other sites on the Internet. You may opt out of personalized advertising at any time by visiting{" "}
                <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-ink-accent transition-standard hover:underline">
                  Google Ads Settings
                </a>{" "}
                or{" "}
                <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-ink-accent transition-standard hover:underline">
                  www.aboutads.info
                </a>
                .
              </li>
              <li><strong className="font-medium text-ink-high">Agora.io</strong> — Encrypted real-time audio, video, and screen-sharing transmission.</li>
              <li><strong className="font-medium text-ink-high">AI Processing Providers</strong> — Used strictly to fulfil explicit Gup AI requests (separate AI thread, Voice Transcription, or Catch-Up summaries) after you grant in-app consent.</li>
              <li>
                <strong className="font-medium text-ink-high">Abacus Counter API</strong> — Aggregate view counters for public blog articles on our website. Requests transmit the article slug to update public view counts without cookies, personal identifiers, or HTTP referrers. Visitors with browser <code className="text-12 font-mono">Do Not Track</code> (DNT) or <code className="text-12 font-mono">Global Privacy Control</code> (GPC) enabled bypass all external requests and use local offline caching.
              </li>
            </ul>
            <p className="mt-8px">By using GupShupGo, you also agree to the policies of these services where applicable.</p>
          </Section>

          <Section title="5. Data Storage & Retention">
            <ul className="list-disc space-y-4px pl-20px">
              <li>Cloud data is stored on Firebase infrastructure (Google Cloud). Local chat caches, Vault encryption keys, and Chat Lock preferences stay on your device.</li>
              <li>Messages and call logs are retained until you delete them or delete your account.</li>
              <li>Moments (status updates) are automatically deleted after 24 hours.</li>
              <li>Billing verification token links are removed when your account is deleted; minimal server-side audit records may be retained briefly for fraud prevention and dispute handling.</li>
              <li>Guest accounts may be deleted after prolonged inactivity.</li>
            </ul>
          </Section>

          <Section title="6. Data Security">
            <ul className="list-disc space-y-4px pl-20px">
              <li>End-to-end encryption using the Signal protocol protects private chats, media, and calls by default.</li>
              <li>The PIN-protected Vault uses Argon2id key derivation locally on your device; Chat Lock uses your device's biometric or screen-lock hardware.</li>
              <li>Firestore and Firebase Storage security rules restrict data access to authenticated owners and intended recipients, and lock subscription and credit counters server-side.</li>
              <li>All data in transit is protected by TLS/HTTPS encryption; Agora RTC channels use encrypted audio/video streams.</li>
            </ul>
            <p className="mt-8px">Despite these measures, no system is 100% secure. Use the App at your own risk.</p>
          </Section>

          <Section title="7. Permissions Requested">
            {/*
              The wrapper boundary is decorative, so it is the inset Hairline
              composed with the elevation in one declaration (Req 4.3, 4.5).
              The `border-b` on the header row and the `divide-y` between body
              rows are NOT decorative: they are the row structure of a real
              two-column data table, which Req 4.3 scopes to *decorative*
              boundaries only. They stay as `border`/`divide`.
            */}
            <div className="mt-8px overflow-x-auto rounded-8 shadow-hairline-12-elevated">
              <table className="w-full text-14 leading-140">
                <thead>
                  <tr className="border-b border-hairline">
                    <th className="px-16px py-8px text-left font-medium text-ink-high">Permission</th>
                    <th className="px-16px py-8px text-left font-medium text-ink-high">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline-divider">
                  {[
                    ["Camera", "Video calls, QR contact scanning, and capturing Moments media"],
                    ["Microphone", "Voice/video calls and voice messages"],
                    ["Storage / Photos", "Selecting, saving, and exporting media files and chat backups"],
                    ["Bluetooth & Nearby Devices", "Discovering and messaging nearby peers in Offline Mesh Chat"],
                    ["Location (Optional)", "Sharing a location pin in chat when you explicitly choose to send one"],
                    ["Biometrics (Optional)", "Unlocking the Secret Vault and locked chats with your fingerprint or face"],
                    ["Notifications & Full-Screen Intent", "Incoming message alerts and lock-screen incoming call screens"],
                    ["Foreground Service & Wake Lock", "Keeping active voice/video calls and screen sharing reliable in the background"],
                    ["Internet", "Connecting to Firebase, Agora, Google Play Billing, and optional Gup AI"],
                  ].map(([perm, purpose]) => (
                    <tr key={perm}>
                      <td className="px-16px py-8px font-medium text-ink-high">{perm}</td>
                      <td className="px-16px py-8px">{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="8. Children's Privacy">
            <p>GupShupGo is not intended for users under the age of 13. We do not knowingly collect personal information from children under 13.</p>
          </Section>

          <Section title="9. Your Rights">
            <ul className="list-disc space-y-4px pl-20px">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request deletion of your account and associated data.</li>
              <li>Withdraw consent for specific data processing activities.</li>
            </ul>
          </Section>

          <Section title="10. Your California Privacy Rights (CCPA/CPRA)">
            <p>
              This section applies to California residents and supplements the rest of this Privacy Policy under the California Consumer Privacy Act, as amended by the California Privacy Rights Act ("CCPA/CPRA").
            </p>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">Categories of personal information we collect</h3>
            <ul className="list-disc space-y-4px pl-20px">
              <li><strong className="font-medium text-ink-high">Identifiers:</strong> phone number, display name, device push token (FCM), and, for guest sign-in, an anonymous identifier.</li>
              <li><strong className="font-medium text-ink-high">Account & profile information:</strong> display name and profile photo.</li>
              <li><strong className="font-medium text-ink-high">Electronic network activity:</strong> online/offline status, delivery and read receipts, and call logs (type, duration, timestamp, status).</li>
              <li><strong className="font-medium text-ink-high">Communications content:</strong> the messages, media, files, and status updates you create and send.</li>
            </ul>
            <p className="mt-8px">
              We do not collect precise geolocation automatically; a location is processed only when you choose to share it in a message. We do not knowingly collect personal information from children (see Children's Privacy).
            </p>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">How we use and disclose it</h3>
            <p>
              We use these categories for the business purposes described in "How We Use Your Information," and we disclose personal information only to the service providers listed in "Third-Party Services" so they can perform services for us.
            </p>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">We do not sell or share your personal information</h3>
            <p>
              We do <strong className="font-medium text-ink-high">not</strong> sell your personal information, and we do not share it for cross-context behavioral advertising, as those terms are defined under the CCPA/CPRA. We have not done so in the preceding 12 months. Because we do not sell or share, no "Do Not Sell or Share My Personal Information" opt-out is required, but you are welcome to contact us with any questions.
            </p>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">Your California rights</h3>
            <ul className="list-disc space-y-4px pl-20px">
              <li>Right to know and access the personal information we have collected about you.</li>
              <li>Right to delete your personal information.</li>
              <li>Right to correct inaccurate personal information.</li>
              <li>Right to opt out of the sale or sharing of personal information (not applicable, as we do not sell or share).</li>
              <li>Right to limit the use of sensitive personal information (we do not use sensitive personal information beyond the purposes permitted by law).</li>
              <li>Right to non-discrimination for exercising any of these rights.</li>
            </ul>
            <p className="mt-8px">
              To exercise these rights, use the{" "}
              <Link to="/delete-account" className="text-ink-accent transition-standard hover:underline">
                Delete Account
              </Link>{" "}
              page or contact us through the channels in "Contact." We will verify your request using your registered phone number and respond within the timeframes required by law. You may use an authorized agent to submit a request on your behalf.
            </p>
          </Section>

          <Section title="11. Your European & UK Privacy Rights (GDPR)">
            <p>
              If you are in the European Economic Area, the United Kingdom, or Switzerland, this section applies to you under the EU General Data Protection Regulation and the UK GDPR. For the purposes of these laws, GupShupGo is the data controller of your personal data.
            </p>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">Legal bases for processing</h3>
            <ul className="list-disc space-y-4px pl-20px">
              <li><strong className="font-medium text-ink-high">Performance of a contract:</strong> to provide the messaging, calling, and account features you request.</li>
              <li><strong className="font-medium text-ink-high">Consent:</strong> for optional features and device permissions you enable (such as notifications, camera, or microphone); you may withdraw consent at any time.</li>
              <li><strong className="font-medium text-ink-high">Legitimate interests:</strong> to keep the service secure, prevent abuse, and operate core functionality, balanced against your rights.</li>
              <li><strong className="font-medium text-ink-high">Legal obligation:</strong> where we must process data to comply with applicable law.</li>
            </ul>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">Your rights</h3>
            <ul className="list-disc space-y-4px pl-20px">
              <li>Access the personal data we hold about you.</li>
              <li>Rectify inaccurate or incomplete data.</li>
              <li>Erase your data (the "right to be forgotten").</li>
              <li>Restrict or object to certain processing.</li>
              <li>Data portability — receive your data in a portable, machine-readable format.</li>
              <li>Withdraw consent at any time, without affecting processing carried out beforehand.</li>
              <li>Lodge a complaint with your local supervisory authority (in the UK, the Information Commissioner's Office).</li>
            </ul>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">International data transfers</h3>
            <p>
              We use service providers (see "Third-Party Services") that may process and store data on infrastructure located outside your country, including outside the EEA and UK. Where personal data is transferred internationally, we rely on appropriate safeguards, such as the European Commission's Standard Contractual Clauses and the UK International Data Transfer Addendum, where required.
            </p>

            <h3 className="mb-8px mt-16px text-19 font-medium leading-130 text-ink-high">Retention</h3>
            <p>
              We retain personal data only for as long as needed for the purposes described in "Data Storage & Retention," after which it is deleted or anonymised.
            </p>

            <p className="mt-8px">
              To exercise any of these rights, use the{" "}
              <Link to="/delete-account" className="text-ink-accent transition-standard hover:underline">
                Delete Account
              </Link>{" "}
              page or contact us through the channels in "Contact." We will respond within the timeframes required by law.
            </p>
          </Section>

          <Section title="12. Open Source Disclosure">
            <p>
              GupShupGo is open-source software licensed under the MIT License. The source code is publicly available at{" "}
              <a href="https://github.com/vansh-121/GupShupGo" target="_blank" rel="noopener noreferrer" className="text-ink-accent transition-standard hover:underline">
                github.com/vansh-121/GupShupGo
              </a>.
            </p>
          </Section>

          <Section title="13. Changes to This Policy">
            <p>We may update this Privacy Policy from time to time. The "Last Updated" date at the top will reflect the most recent revision. Continued use of the App after changes constitutes acceptance of the updated policy.</p>
          </Section>

          <Section title="14. Contact">
            <p>For privacy-related inquiries, data deletion requests, or concerns:</p>
            <ul className="mt-8px list-disc space-y-4px pl-20px">
              <li>
                GitHub:{" "}
                <a href="https://github.com/vansh-121" target="_blank" rel="noopener noreferrer" className="text-ink-accent transition-standard hover:underline">
                  github.com/vansh-121
                </a>
              </li>
              <li>
                Issues:{" "}
                <a href="https://github.com/vansh-121/GupShupGo/issues" target="_blank" rel="noopener noreferrer" className="text-ink-accent transition-standard hover:underline">
                  github.com/vansh-121/GupShupGo/issues
                </a>
              </li>
            </ul>
          </Section>
        </div>
      </PageContainer>
    </SiteShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-12px text-25 font-medium leading-120 text-ink-high">{title}</h2>
      <div className="space-y-8px">{children}</div>
    </section>
  );
}
