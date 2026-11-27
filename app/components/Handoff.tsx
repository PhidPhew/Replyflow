const rules = [
  {
    when: "A refund is over $80",
    what: "You can set the amount. Anything above it goes to a person with the order already pulled up.",
  },
  {
    when: "The customer sounds upset",
    what: "Angry or anxious messages skip the auto queue and get a note on why they were flagged.",
  },
  {
    when: "It isn't sure",
    what: "If the answer isn't in your order data or your policies, it says so instead of guessing.",
  },
  {
    when: "It's a repeat customer",
    what: "Tag VIPs in Shopify and their tickets always land with your team first.",
  },
];

export default function Handoff() {
  return (
    <section id="handoff" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            It knows when to pass a ticket to you.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink">
            Auto-sending is for the boring, predictable questions. These ones always come back to
            a human, even on topics you&apos;ve switched to auto.
          </p>

          <figure className="mt-12 max-w-md border-l-4 border-pine pl-6">
            <blockquote className="text-2xl font-semibold leading-snug tracking-[-0.01em]">
              “Monday mornings used to be three hours of weekend tickets. Now it&apos;s twenty
              minutes of reading what it flagged.”
            </blockquote>
            <figcaption className="mt-4 text-[15px] text-ink">
              Mira Okafor, founder of Moss &amp; Mane
              <span className="block text-sm">Fictional quote for this concept page</span>
            </figcaption>
          </figure>
        </div>

        <ul className="self-start rounded-[22px] border-2 border-pine bg-milk">
          {rules.map((r, i) => (
            <li key={r.when} className={`flex gap-4 p-6 sm:p-7 ${i ? "border-t border-rose" : ""}`}>
              <svg className="mt-1 shrink-0" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                <path d="M9 6 4 11l5 5M4.5 11H14a4 4 0 0 1 4 4v1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <p className="text-lg font-bold">{r.when}</p>
                <p className="mt-1 text-[16px] leading-relaxed text-ink">{r.what}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
