"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const plans = [
  { name: "Starter", max: 500, price: 49 },
  { name: "Growth", max: 2000, price: 149 },
  { name: "Scale", max: 6000, price: 349 },
];

const money = (n: number) =>
  (n < 0 ? "-$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US");

export default function Calculator() {
  const reduce = useReducedMotion();
  const [tickets, setTickets] = useState(1200);
  const [minutes, setMinutes] = useState(6);
  const [rate, setRate] = useState(18);
  const [share, setShare] = useState(55);

  const handled = Math.round((tickets * share) / 100);
  // every ticket Replyflow handles still costs about a minute to check or approve
  const hours = (handled * Math.max(0, minutes - 1)) / 60;
  const value = hours * rate;
  const plan = plans.find((p) => tickets <= p.max) ?? plans[2];
  const net = value - plan.price;
  const perWeek = Math.round(hours / 4.3);
  const weekly =
    perWeek < 1 ? "less than an hour a week" : `about ${perWeek} hour${perWeek === 1 ? "" : "s"} a week`;
  const worthIt = net > 0;

  return (
    <section id="calculator" className="bg-pine text-milk">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[1fr_minmax(0,25rem)] lg:gap-20">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            What would a month look like?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-milk/75">
            Move the sliders to match your store. The receipt updates as you go, and it already
            takes off the plan you&apos;d need.
          </p>

          <div className="mt-12 space-y-9">
            <Slider label="Tickets per month" value={tickets} min={100} max={6000} step={50}
              onChange={setTickets} display={tickets.toLocaleString("en-US")} />
            <Slider label="Minutes your team spends per reply" value={minutes} min={2} max={15} step={1}
              onChange={setMinutes} display={`${minutes} min`} />
            <Slider label="Hourly cost of a support person" value={rate} min={8} max={45} step={1}
              onChange={setRate} display={`$${rate}`} />
            <Slider label="Tickets Replyflow handles" value={share} min={30} max={75} step={5}
              onChange={setShare} display={`${share}%`}
              hint="Most stores land between 45% and 65% in the first month." />
          </div>

          {/* phones: the receipt sits below the sliders, so keep the total in view while dragging */}
          <div className="sticky bottom-4 mt-10 flex items-baseline justify-between rounded-2xl border-2 border-pine bg-milk px-5 py-3 font-receipt text-pine shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] lg:hidden" aria-hidden="true">
            <span className="font-bold">{worthIt ? "YOU KEEP" : "YOU'D LOSE"}</span>
            <span className="tnum text-2xl font-bold">{money(Math.abs(net))}/mo</span>
          </div>
        </div>

        <div className="relative pt-3">
          {/* printer slot */}
          <div aria-hidden="true" className="absolute inset-x-[-12px] top-0 h-3 rounded-full bg-[#0a2219]" />
          <motion.div
            initial={reduce ? false : { y: -40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="torn-bottom relative bg-milk px-6 pt-8 font-receipt text-[15px] text-pine sm:px-7"
          >
            <div className="text-center">
              <p className="text-lg font-bold">REPLYFLOW</p>
              <p>Your month, itemized</p>
              <p aria-hidden="true" className="overflow-hidden whitespace-nowrap text-pine/50">------------------------------------------</p>
            </div>
            <dl className="mt-3 space-y-2.5" aria-live="polite">
              <Row k="Tickets in" v={tickets.toLocaleString("en-US")} />
              <Row k={`Handled (${share}%)`} v={handled.toLocaleString("en-US")} />
              <Row k="Team hours saved" v={`${Math.round(hours).toLocaleString("en-US")} h`} />
              <Row k={`Value at $${rate}/h`} v={money(value)} />
              <Row k={`${plan.name} plan`} v={money(-plan.price)} />
            </dl>
            <p aria-hidden="true" className="mt-3 overflow-hidden whitespace-nowrap text-pine/50">------------------------------------------</p>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <span className="font-bold">{worthIt ? "YOU KEEP" : "YOU'D LOSE"}</span>
              <motion.span
                key={Math.round(net)}
                initial={reduce ? false : { backgroundColor: "rgba(47,138,95,0.25)" }}
                animate={{ backgroundColor: "rgba(47,138,95,0)" }}
                transition={{ duration: 0.6 }}
                className="tnum -mr-1 rounded px-1 text-3xl font-bold"
              >
                {money(Math.abs(net))}
              </motion.span>
            </div>
            <p className="mt-1 text-right text-sm">
              {worthIt
                ? `and ${weekly}`
                : "At this size, answering by hand is cheaper. Come back when you grow."}
            </p>
            <p className="mt-6 text-center text-[13px] leading-snug text-pine/70">
              Estimate only. Replyflow is a concept product and these numbers are illustrative.
            </p>
            <Barcode />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="shrink-0">{k}</dt>
      <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-3px] border-b-2 border-dotted border-pine/30" />
      <dd className="tnum shrink-0 font-bold">{v}</dd>
    </div>
  );
}

function Slider(props: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (n: number) => void; display: string; hint?: string;
}) {
  const id = useId();
  const pct = ((props.value - props.min) / (props.max - props.min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[17px] text-milk/85">{props.label}</label>
        <output htmlFor={id} className="tnum shrink-0 whitespace-nowrap text-2xl font-bold">{props.display}</output>
      </div>
      <input id={id} type="range" min={props.min} max={props.max} step={props.step} value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="mt-3"
        style={{ background: `linear-gradient(to right, var(--color-blush) ${pct}%, rgba(255,253,251,0.2) ${pct}%)` }}
      />
      {props.hint && <p className="mt-2 text-sm text-milk/60">{props.hint}</p>}
    </div>
  );
}

function Barcode() {
  const bars = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2];
  return (
    <div aria-hidden="true" className="mx-auto mt-5 flex h-10 w-fit items-stretch gap-[2px]">
      {bars.map((w, i) => (
        <span key={i} className={i % 2 ? "bg-transparent" : "bg-pine"} style={{ width: w * 2 }} />
      ))}
    </div>
  );
}
