interface FAQProps {
  title?: string
  faqs: { question: string; answer: string }[]
}

export default function FAQ({ title = 'Frequently Asked Questions', faqs }: FAQProps) {
  return (
    <section className="mt-16" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-display text-2xl font-bold text-white">
        {title}
      </h2>
      <div className="mt-6 space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group glass-card overflow-hidden"
          >
            <summary className="cursor-pointer px-5 py-4 font-medium text-white marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-4">
                {faq.question}
                <span className="shrink-0 text-brand-400 transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-400">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
