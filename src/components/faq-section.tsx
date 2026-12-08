type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  title: string;
  faqs: FaqItem[];
};

export function FaqSection({ title, faqs }: FaqSectionProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Frequently asked questions</p>
          <h2>{title}</h2>
        </div>
        <div className="service-faq-list">
          {faqs.map(({ question, answer }) => (
            <details className="service-faq" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
