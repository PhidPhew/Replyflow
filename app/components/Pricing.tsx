const tiers = [
  {
    name: "Starter",
    price: 49,
    tickets: "Up to 500 tickets a month",
    fit: "For a store with one person on support, often the founder.",
    items: ["Drafts for every ticket", "Auto-send for order status", "Gmail or one helpdesk"],
  },
  {
    name: "Growth",
    price: 149,
    tickets: "Up to 2,000 tickets a month",
    fit: "For a small support team that's drowning in the holidays.",
    items: ["Everything in Starter", "Auto-send for any topic you pick", "Handoff rules and VIP tags", "Weekly report on what it answered"],
    featured: true,
  },
  {
    name: "Scale",
    price: 349,
    tickets: "Up to 6,000 tickets a month",
    fit: "For stores with several brands or a team across time zones.",
    items: ["Everything in Growth", "Multiple stores and voices", "Replies in 30 languages", "Priority support from real people"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-rose bg-milk">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
          Priced by tickets, so a quiet month costs less.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">
          Every plan starts with a 14-day trial. Go over your limit and it keeps drafting; we&apos;ll
          only ask you to move up if it happens two months in a row.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-start">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`rounded-[22px] border-2 border-pine p-7 ${t.featured ? "bg-pine text-milk shadow-[8px_8px_0_var(--color-leaf)]" : "bg-blush/50"}`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-bold">{t.name}</h3>
                {t.featured && <span className="rounded-full bg-blush px-3 py-1 text-sm font-semibold text-pine">Most stores pick this</span>}
              </div>
              <p className="mt-5">
                <span className="tnum text-5xl font-extrabold tracking-tight">${t.price}</span>
                <span className={t.featured ? "text-milk/70" : "text-ink"}> /month</span>
              </p>
              <p className="mt-2 font-semibold">{t.tickets}</p>
              <p className={`mt-3 text-[15px] leading-relaxed ${t.featured ? "text-milk/75" : "text-ink"}`}>{t.fit}</p>
              <ul className="mt-6 space-y-2.5 text-[16px]">
                {t.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <svg className="mt-1 shrink-0" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 block rounded-full px-5 py-3 text-center font-semibold ${t.featured ? "bg-blush text-pine hover:bg-milk" : "border-2 border-pine hover:bg-pine hover:text-milk"}`}
              >
                Start the {t.name} trial
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
