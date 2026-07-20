interface FAQProps {
  title?: string
  faqs: { question: string; answer: string }[]
}

export default function FAQ({ title = 'Frequently Asked Questions', faqs }: FAQProps) {
  return (
    <section className="mt-10 sm:mt-16" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-display text-xl font-bold text-white sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-2 sm:mt-6 sm:space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group glass-card overflow-hidden"
          >
            <summary className="cursor-pointer list-none px-4 py-4 font-medium text-white marker:content-none active:bg-white/5 sm:px-5 [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-3 text-sm leading-snug sm:text-base">
                <span className="flex-1">{faq.question}</span>
                <span className="mt-0.5 shrink-0 text-lg text-brand-400 transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <div className="border-t border-white/10 px-4 py-4 text-sm leading-relaxed text-slate-400 sm:px-5">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
