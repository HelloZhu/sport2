import { Link } from 'react-router-dom'
import StaticPage from '../components/StaticPage'
import { CONTACT_EMAIL, SITE_NAME } from '../lib/site'

export default function ContactPage() {
  return (
    <StaticPage
      title="Contact"
      description={`Reach the ${SITE_NAME} team by email for feedback, corrections, and partnership inquiries.`}
      path="/contact"
    >
      <p>
        We do not run a support desk or live chat. Email is the fastest way to reach us, and we
        usually reply within a few business days.
      </p>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg font-semibold text-white">Email</h2>
        <p className="mt-3">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-lg font-medium text-brand-400 hover:text-brand-300"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">What to write about</h2>
        <ul className="mt-3 list-inside list-disc space-y-2">
          <li>Factual corrections on a guide or comparison</li>
          <li>Suggestions for new scenarios or tool matchups</li>
          <li>Broken links, bugs, or problems with live compare</li>
          <li>Privacy questions (see also our <Link to="/privacy" className="text-brand-400 hover:text-brand-300">privacy policy</Link>)</li>
          <li>Press or partnership inquiries</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Before you email</h2>
        <p className="mt-3">
          Include the page URL if your note is about specific content. For compare issues, mention
          which scenario and tools you selected. Screenshots help when something looks wrong on
          mobile.
        </p>
      </section>
    </StaticPage>
  )
}
