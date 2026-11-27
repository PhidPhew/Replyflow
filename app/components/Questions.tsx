const topics = [
  { q: "Where's my order?", share: 38, auto: true, eg: "“It says delivered but I don't have it”" },
  { q: "Returns and exchanges", share: 21, auto: true, eg: "“Can I swap this for a size up?”" },
  { q: "Sizing and product details", share: 14, auto: true, eg: "“Does the wool jumper run small?”" },
  { q: "Shipping times and costs", share: 9, auto: true, eg: "“Do you ship to Norway before Christmas?”" },
  { q: "Discount codes", share: 6, auto: false, eg: "“My code WELCOME10 isn't working”" },
  { q: "Everything else", share: 12, auto: false, eg: "Complaints, wholesale, press, the odd poem" },
];

const shades = ["#12372a", "#1f5641", "#2f8a5f", "#6fae8b", "#b6d6c2", "#e3b9b1"];

export default function Questions() {
  return (
    <section id="questions" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="max-w-2xl">
        <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
          Five questions fill most of your inbox.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink">
          In a typical store, nearly nine tickets in ten are one of these. Replyflow already knows
          how to answer them, using your order data and your own policies.
        </p>
      </div>

      {/* one stacked bar = 100% of tickets */}
      <div className="mt-12 flex h-14 overflow-hidden rounded-2xl border-2 border-pine" role="img"
        aria-label="Ticket mix: order status 38%, returns 21%, sizing 14%, shipping 9%, discount codes 6%, other 12%">
        {topics.map((t, i) => (
          <div key={t.q} style={{ width: `${t.share}%`, background: shades[i] }}
            className={`flex items-center px-3 text-sm font-bold tnum ${i < 3 ? "text-milk" : "text-pine"} ${i ? "border-l-2 border-pine" : ""}`}>
            <span className={t.share < 8 ? "sr-only" : t.share < 15 ? "sr-only sm:not-sr-only" : ""}>{t.share}%</span>
          </div>
        ))}
      </div>

      <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t, i) => (
          <li key={t.q} className="flex gap-4 border-t border-rose py-5">
            <span aria-hidden="true" className="mt-1.5 size-3.5 shrink-0 rounded-full border-2 border-pine" style={{ background: shades[i] }} />
            <div>
              <p className="flex flex-wrap items-baseline gap-x-2 text-lg font-bold">
                {t.q} <span className="tnum text-base font-normal text-ink">{t.share}%</span>
              </p>
              <p className="mt-1 text-[15px] text-ink">{t.eg}</p>
              <p className={`mt-2 text-sm font-semibold ${t.auto ? "text-leaf" : "text-ink"}`}>
                {t.auto ? "Can send on its own" : "Drafts it, you send"}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-ink">Mix based on a made-up sample of 10,000 tickets, for this concept page.</p>
    </section>
  );
}
