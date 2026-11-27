const stores = [
  { name: "Moss & Mane", cls: "font-serif italic text-xl" },
  { name: "FIELDDAY", cls: "font-extrabold tracking-[0.18em] text-base" },
  { name: "kettle coffee co.", cls: "font-receipt text-lg lowercase" },
  { name: "Lumi Skin", cls: "font-light text-[1.4rem] tracking-tight" },
  { name: "Brightside Socks", cls: "font-black text-xl -skew-x-6" },
];

export default function Stores() {
  return (
    <section aria-label="Stores using Replyflow" className="border-y border-rose bg-blush-deep/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 text-[15px] text-ink lg:max-w-[11rem]">
          Answering tickets for 900+ Shopify stores, including
        </p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 whitespace-nowrap text-pine/80">
          {stores.map((s) => (
            <li key={s.name} className={s.cls}>{s.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
