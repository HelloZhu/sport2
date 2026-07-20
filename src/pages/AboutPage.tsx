import { Link } from 'react-router-dom'
import StaticPage from '../components/StaticPage'
import { SITE_NAME } from '../lib/site'

export default function AboutPage() {
  return (
    <StaticPage
      title="About Us"
      description={`What ${SITE_NAME} is, how we test AI tools, and how we stay honest about recommendations.`}
      path="/about"
    >
      <p>
        {SITE_NAME} started from a simple frustration: most "best AI" lists read like they were
        written without running the tools. We wanted a place where you could pick a task, send the
        same prompt to several assistants, and judge the answers yourself.
      </p>

      <section>
        <h2 className="text-lg font-semibold text-white">What we do</h2>
        <p className="mt-3">
          We publish scenario guides (coding, writing, math) and long-tail comparisons for specific
          jobs like Python development or essay writing. Each page includes tool rankings, sample
          prompts, and FAQs based on hands-on testing, not press releases.
        </p>
        <p className="mt-3">
          The live compare tool sends your prompt to multiple models side by side. That is the core
          of the site: less speculation, more output you can read in a minute.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">How we rank tools</h2>
        <p className="mt-3">
          Rankings weigh output quality on real prompts, pricing and free tiers, and how each tool
          fits the scenario. We update pages when models change. No tool pays for placement on our
          ranked lists.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Affiliate disclosure</h2>
        <p className="mt-3">
          Some outbound links are affiliate links. If you sign up through them, we may earn a
          commission at no extra cost to you. That helps cover hosting, but it does not change
          which tool we recommend for a given task.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">Get in touch</h2>
        <p className="mt-3">
          Spotted an error, want to suggest a comparison, or have a partnership question?{' '}
          <Link to="/contact" className="text-brand-400 hover:text-brand-300">
            Contact us
          </Link>
          . We read every message.
        </p>
      </section>
    </StaticPage>
  )
}
