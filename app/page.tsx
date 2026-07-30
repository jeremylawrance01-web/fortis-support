import Link from "next/link";

const SUPPORT_EMAIL = "jeremy.lawrance01@gmail.com";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>Fortis</span>
        </Link>
        <nav aria-label="Support navigation">
          <Link href="/privacy">Privacy</Link>
          <a href={`mailto:${SUPPORT_EMAIL}`}>Contact</a>
        </nav>
      </header>

      <section className="hero">
        <p className="eyebrow">Strength, structured</p>
        <h1>Fortis support</h1>
        <p className="lede">
          Help with training plans, guided sessions, locally stored data,
          Fortis Pro purchases, and purchase restoration.
        </p>
        <div className="actions">
          <a className="primary-action" href={`mailto:${SUPPORT_EMAIL}`}>
            Email support
          </a>
          <Link className="secondary-action" href="/privacy">
            Read the privacy policy
          </Link>
        </div>
      </section>

      <section className="content-grid" aria-label="Support information">
        <article className="panel">
          <p className="panel-number">01</p>
          <h2>Before contacting us</h2>
          <ul>
            <li>Include the Fortis app version and your iPhone model.</li>
            <li>Describe what you expected and what happened instead.</li>
            <li>Do not send sensitive health or identifying information.</li>
          </ul>
        </article>

        <article className="panel">
          <p className="panel-number">02</p>
          <h2>Your data stays with you</h2>
          <p>
            Fortis does not require an account. Training plans, lifts, session
            history, preferences, and backups are handled on your device.
            Apple processes optional Fortis Pro purchases.
          </p>
        </article>

        <article className="panel">
          <p className="panel-number">03</p>
          <h2>Purchases and backups</h2>
          <p>
            Restore Fortis Pro from the Pro screen. Use Settings to export a
            training backup. Deleting the app removes locally stored data unless
            it is retained in an operating-system device backup.
          </p>
        </article>
      </section>

      <section className="notice">
        <h2>Training safely</h2>
        <p>
          Fortis provides planning and logging tools, not medical advice.
          Exercise within your abilities and seek advice from a qualified
          professional if you have an injury, medical condition, or concern.
        </p>
      </section>

      <footer>
        <span>© 2026 Fortis</span>
        <span>Independent strength-training software</span>
      </footer>
    </main>
  );
}
