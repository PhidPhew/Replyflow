const faqs = [
  {
    q: "Will my customers know a bot wrote the reply?",
    a: "That's up to you. By default replies are signed by your team, the same way a macro would be. You can add a short line saying the reply was drafted with help, and some stores do.",
  },
  {
    q: "Can it send something I haven't approved?",
    a: "Only for the topics you switch to auto. New stores start with drafts for everything. You can turn auto off for any topic in one click, and the handoff rules still apply when it's on.",
  },
  {
    q: "What if it gets an order wrong?",
    a: "It only quotes facts it can read from Shopify and your carrier: dates, items, tracking. If a detail is missing it says it will check, and the ticket goes to you instead.",
  },
  {
    q: "Which helpdesks does it work with?",
    a: "Gmail, Gorgias, Zendesk and Help Scout. Replies appear inside the tool you already use, so your team doesn't need another tab.",
  },
  {
    q: "Is my customer data used to train AI models?",
    a: "No. Your tickets are used to write replies for your store and nothing else. You can delete everything from the settings page, and it's gone within 24 hours.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
      <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Questions store owners ask us
      </h2>
      <div className="border-t-2 border-pine">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-rose">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-pine text-xl leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[40rem] pb-6 text-[17px] leading-relaxed text-ink">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
