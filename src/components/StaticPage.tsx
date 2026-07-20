import Breadcrumb from './Breadcrumb'
import SEO, { breadcrumbSchema } from './SEO'

interface StaticPageProps {
  title: string
  description: string
  path: string
  children: React.ReactNode
}

export default function StaticPage({ title, description, path, children }: StaticPageProps) {
  return (
    <>
      <SEO
        title={title}
        description={description}
        path={path}
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: title, path },
          ]),
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-16">
        <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: title }]} />

        <article>
          <h1 className="font-display text-2xl font-bold text-white sm:text-4xl">{title}</h1>
          <div className="prose-site mt-8 space-y-6 text-sm leading-relaxed text-slate-400 sm:text-base">
            {children}
          </div>
        </article>
      </div>
    </>
  )
}
