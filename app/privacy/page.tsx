import type { Metadata } from "next";
import Link from "next/link";

const SUPPORT_EMAIL = "jeremy.lawrance01@gmail.com";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Fortis strength-training app.",
};

export default function PrivacyPolicy() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>Fortis</span>
        </Link>
        <nav aria-label="Support navigation">
          <Link href="/">Support</Link>
          <a href={`mailto:${SUPPORT_EMAIL}`}>Contact</a>
        </nav>
      </header>

      <article className="policy">
        <p className="eyebrow">Privacy</p>
        <h1>Privacy policy</h1>
        <p className="effective">Effective 30 July 2026</p>

        <h2>Fortis does not collect your data</h2>
        <p>
          Fortis has no user accounts, login, analytics, advertising, or
          tracking software. We do not collect, sell, or share personal data,
          training data, or device identifiers, and we do not track you across
          other apps or websites.
        </p>

        <h2>Your training data stays on your device</h2>
        <p>
          Information you enter—including exercise preferences, injury-related
          exclusions, lifts, training maxes, generated programs, session logs,
          cardio settings, and app preferences—is stored locally on your device.
          It is not sent to Fortis or to a third party.
        </p>
        <ul>
          <li>Deleting Fortis deletes its locally stored data.</li>
          <li>Fortis cannot access or recover that data for you.</li>
          <li>You can export and restore a Fortis backup from Settings.</li>
          <li>
            Your operating system may include Fortis data in a device backup
            governed by Apple’s privacy terms and your backup settings.
          </li>
        </ul>

        <h2>Purchases</h2>
        <p>
          Fortis offers optional Fortis Pro monthly and annual subscriptions,
          plus a one-time lifetime purchase. Apple processes these purchases
          through the App Store using StoreKit. Fortis receives only verified
          product and entitlement status needed to unlock Pro features; we do
          not receive your Apple ID, payment details, or billing address.
        </p>
        <p>
          Loading prices, purchasing, and restoring purchases require an App
          Store connection. Apple processes transaction information under
          Apple’s privacy policy. Fortis does not send purchase information to
          a Fortis server or to an analytics provider.
        </p>

        <h2>Children’s privacy</h2>
        <p>
          Fortis does not collect data from anyone, including children.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If this policy changes, the updated version and effective date will be
          published on this page.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about privacy can be sent to{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </article>

      <footer>
        <span>© 2026 Fortis</span>
        <span>Independent strength-training software</span>
      </footer>
    </main>
  );
}
