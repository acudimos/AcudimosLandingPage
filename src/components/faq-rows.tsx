/** Preguntas grandes a la izquierda, respuestas siempre abiertas sobre el eje. */
export function FaqRows({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <dl className="mt-14 lg:mt-20 space-y-12 lg:space-y-16">
      {faqs.map((faq) => (
        <div key={faq.question} className="lg:grid lg:grid-cols-12 lg:gap-x-8 items-baseline">
          <dt data-reveal className="lg:col-span-5 text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.02em] text-balance">
            {faq.question}
          </dt>
          <dd data-reveal style={{ "--d": "80ms" } as React.CSSProperties} className="mt-3 lg:mt-0 lg:col-start-6 lg:col-span-6 text-body leading-relaxed max-w-[58ch]">
            {faq.answer}
          </dd>
        </div>
      ))}
    </dl>
  );
}
