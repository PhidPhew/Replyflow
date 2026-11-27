export default function FinalCta() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[28px] bg-pine px-7 py-16 text-milk sm:px-14 sm:py-20">
        <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          Let tomorrow&apos;s “where&apos;s my order?” answer itself.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-milk/75">
          Install it tonight, keep it on drafts for a week, and switch on auto when you&apos;re ready.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#pricing" className="rounded-full bg-blush px-6 py-3.5 text-lg font-semibold text-pine hover:bg-milk">
            Install on Shopify
          </a>
          <span className="text-milk/70">14-day free trial, no card needed</span>
        </div>
      </div>
    </section>
  );
}
