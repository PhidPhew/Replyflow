const steps = [
  {
    t: "Connect your store and inbox",
    d: "Install the Shopify app and sign in to Gmail, Gorgias or Zendesk. It takes about five minutes and nothing changes for your customers yet.",
  },
  {
    t: "It reads how you already reply",
    d: "Replyflow studies your last 500 answers, your return policy and your shipping pages, so drafts sound like your team and quote your actual rules.",
  },
  {
    t: "You choose what it sends alone",
    d: "Start with drafts only. Once you trust a topic, like order status, switch it to auto. Everything else still waits for a person.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="border-t border-rose bg-milk">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
          Set up on a Tuesday. Trust it by Friday.
        </h2>
        <ol className="space-y-10">
          {steps.map((s, i) => (
            <li key={s.t} className="grid grid-cols-[3rem_1fr] gap-4">
              <span className="grid size-11 place-items-center rounded-full border-2 border-pine text-lg font-bold tnum">{i + 1}</span>
              <div>
                <h3 className="text-xl font-bold">{s.t}</h3>
                <p className="mt-2 max-w-[36rem] text-[17px] leading-relaxed text-ink">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
