import { Link } from 'react-router-dom'
import StaticPage from '../components/StaticPage'
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../lib/site'

export default function PrivacyPage() {
  const updated = 'July 20, 2026'

  return (
    <StaticPage
      title="Privacy Policy"
      description={`How ${SITE_NAME} handles data when you browse the site or use live AI comparisons.`}
      path="/privacy"
    >
      <p>
        <strong className="text-slate-200">Last updated:</strong> {updated}
      </p>

      <p>
        {SITE_NAME} ({SITE_URL}) helps you compare AI tools. This policy explains what we collect,
        what we do not collect, and how third-party services fit in.
      </p>

      <section>
        <h2 className="text-lg font-semibold text-white">What we collect</h2>
        <p className="mt-3">
          We do not ask you to create an account. When you browse the site, our hosting provider
          (Netlify) may log standard server data such as your IP address, browser type, referring
          page, and request time. That is normal for any website and helps us keep the site running.
        </p>
        <p className="mt-3">
          If you use the live compare feature, the prompt you type is sent to our serverless
          function so we can request responses from AI providers. We do not store those prompts in a
          database. They pass through to generate a one-time response and are not kept for
          marketing or profiling.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Third-party AI services</h2>
        <p className="mt-3">
          Live comparisons may call external APIs (for example OpenAI or DeepSeek, depending on
          server configuration). When that happens, your prompt is handled under those providers'
          own privacy policies. If no API key is configured, the site shows demo responses instead
          and nothing is sent to an external model.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Affiliate links</h2>
        <p className="mt-3">
          Some links to AI products are affiliate links. Clicking them may set a cookie or tracking
          parameter from the vendor so they know you came from this site. We do not control those
          third-party cookies. Check each product's site for its own policy.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Cookies and local storage</h2>
        <p className="mt-3">
          The site itself does not use advertising cookies or sell your data. Your browser may store
          small amounts of local data for basic site behavior. Third-party fonts are loaded from
          Google Fonts; Google may receive your IP address when those files load.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Children</h2>
        <p className="mt-3">
          This site is not directed at children under 13. We do not knowingly collect personal
          information from children.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Changes</h2>
        <p className="mt-3">
          We may update this page when features change. The date at the top will reflect the latest
          revision.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Contact</h2>
        <p className="mt-3">
          Questions about privacy? Email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-400 hover:text-brand-300">
            {CONTACT_EMAIL}
          </a>{' '}
          or visit our <Link to="/contact" className="text-brand-400 hover:text-brand-300">contact page</Link>.
        </p>
      </section>
    </StaticPage>
  )
}
