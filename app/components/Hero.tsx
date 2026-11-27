"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const REPLY =
  "Hi Priya, your linen shirt left our studio on Thursday and DHL has it in Leipzig today. It should reach you on Monday. Your tracking number is JD0142 if you'd like to follow it. Thanks for waiting!\n\nMira at Moss & Mane";

const ORDER = [
  ["Order", "#4172, Linen camp shirt (M)"],
  ["Paid", "Nov 18"],
  ["Shipped", "Nov 21, DHL Express"],
  ["Now", "In transit, Leipzig hub"],
  ["Arrives", "Mon, Nov 30"],
];

// stage: 0 = ticket only, 1 = order lookup, 2 = typing reply, 3 = sent
export default function Hero() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [chars, setChars] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce) {
      setStage(3);
      setChars(REPLY.length);
      return;
    }
    setStage(0);
    setChars(0);
    const t1 = setTimeout(() => setStage(1), 900);
    const t2 = setTimeout(() => setStage(2), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [reduce, run]);

  useEffect(() => {
    if (stage !== 2) return;
    if (chars >= REPLY.length) {
      const t = setTimeout(() => setStage(3), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setChars((c) => Math.min(REPLY.length, c + 3)), 22);
    return () => clearTimeout(t);
  }, [stage, chars]);

  const fade = reduce ? {} : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 } };

  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pt-20">
      <div>
        <h1 className="text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]">
          Stop typing the same reply 40 times a day.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink sm:text-xl">
          Replyflow reads each support ticket, checks the order in Shopify, and drafts an answer
          in your store&apos;s voice. You approve it, or let it send on its own for the questions you pick.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#pricing" className="rounded-full bg-pine px-6 py-3.5 text-lg font-semibold text-milk hover:bg-pine-soft">
            Install on Shopify
          </a>
          <a href="#calculator" className="rounded-full border-2 border-pine px-6 py-3 text-lg font-semibold hover:bg-pine hover:text-milk">
            Work out your savings
          </a>
        </div>
        <p className="mt-4 text-[15px] text-ink">14-day free trial. Works with Gmail, Gorgias and Zendesk.</p>
      </div>

      <div className="relative">
        {/* the queue counter sits behind the card like a sticky note */}
        <div className="absolute -top-5 right-4 z-10 rotate-2 rounded-lg bg-pine px-3.5 py-2 text-milk shadow-[0_6px_0_var(--color-pine-soft)] sm:right-8">
          <span className="text-sm">Open tickets </span>
          <span className="tnum text-lg font-bold">{stage === 3 ? 37 : 38}</span>
        </div>

        <div className="rounded-[22px] border-2 border-pine bg-milk p-5 pt-10 shadow-[8px_8px_0_var(--color-pine)] sm:p-7 sm:pt-9">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush-deep font-bold">P</span>
            <div className="min-w-0">
              <p className="font-semibold">Priya Shah <span className="font-normal text-ink">via email, 7:42 am</span></p>
              <p className="mt-1 text-[17px] leading-snug">
                hi, I ordered the linen shirt last week and still nothing?? order 4172
              </p>
            </div>
          </div>

          <div className="mt-5 min-h-[9.5rem] rounded-xl bg-blush/60 p-4 font-receipt text-[13.5px] leading-6 sm:text-sm">
            <p className="mb-1 flex items-center gap-2 font-sans text-[13px] font-semibold text-ink">
              <ShopIcon /> {stage >= 1 ? "Found in Shopify" : "Checking Shopify…"}
            </p>
            <AnimatePresence>
              {stage >= 1 &&
                ORDER.map(([k, v], i) => (
                  <motion.div
                    key={k + run}
                    {...fade}
                    transition={{ delay: i * 0.18, duration: 0.3 }}
                    className="grid grid-cols-[5.5rem_1fr] gap-2"
                  >
                    <span className="text-ink">{k}</span>
                    <span>{v}</span>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>

          <div className="mt-5">
            <p className="text-[13px] font-semibold text-ink">
              {stage < 2 ? "Reply" : stage === 2 ? "Drafting reply…" : "Reply, sent automatically (order status is on auto)"}
            </p>
            <p className="mt-1.5 min-h-[9rem] whitespace-pre-line text-[16px] leading-relaxed" aria-live="off">
              {REPLY.slice(0, chars)}
              {stage === 2 && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-pine" />}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-rose pt-4">
            <AnimatePresence mode="wait">
              {stage === 3 ? (
                <motion.span key="sent" {...fade} className="inline-flex items-center gap-2 font-semibold text-leaf">
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3.5 9.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Sent in 6 seconds
                </motion.span>
              ) : (
                <span key="wait" className="text-ink">Working on it</span>
              )}
            </AnimatePresence>
            {!reduce && (
              <button onClick={() => setRun((r) => r + 1)} className="text-sm font-semibold underline underline-offset-4 hover:text-leaf">
                Replay
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2 4.5h10l-.8 8H2.8L2 4.5Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M4.8 4.5V3.6a2.2 2.2 0 0 1 4.4 0v.9" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
