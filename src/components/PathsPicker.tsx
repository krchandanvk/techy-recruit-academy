"use client";
import { useState } from "react";
import Link from "next/link";
import { T } from "@/components/T";
import { Money } from "@/components/Money";

export type PickerCourse = { num: number; slug: string; title: string; weeks: number };
export type PickerPath = { slug: string; name: string; interest: string; roles: string; courses: PickerCourse[] };

// Same limit as MAX_SINGLE_CART on the server (src/lib/orders.ts).
const MAX = 6;
const SINGLE_INR = 699, SINGLE_USD = 8.99, PATH_INR = 2396;
const fmtInr = (n: number) => "₹" + n.toLocaleString("en-IN");
const fmtUsd = (n: number) => "$" + n.toFixed(2);

export function PathsPicker({ paths, payments, ready = [], pathsOpen = [] }: { paths: PickerPath[]; payments: boolean; ready?: number[]; pathsOpen?: string[] }) {
  const isReady = (num: number) => ready.includes(num);
  const [chosen, setChosen] = useState<number[]>([]);
  const all = new Map(paths.flatMap((p) => p.courses.map((c) => [c.num, c] as const)));
  const full = chosen.length >= MAX;

  const toggle = (num: number) =>
    isReady(num) && setChosen((cur) => (cur.includes(num) ? cur.filter((n) => n !== num) : cur.length >= MAX ? cur : [...cur, num]));

  const picked = chosen.map((n) => all.get(n)!).filter(Boolean);
  const n = picked.length;
  // A selection that covers a whole path is cheaper (or richer) as the Career Course plan.
  const coveredPath = paths.find((p) => pathsOpen.includes(p.slug) && p.courses.every((c) => chosen.includes(c.num)));
  const checkoutHref = `/checkout?plan=single&courses=${picked.map((c) => c.slug).join(",")}`;

  return (
    <>
      {payments && (
        <p className="mt-3 max-w-3xl rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">
          <T
            hi={<>Poora Career Course nahi chahiye? Kisi bhi Career Course se courses pe tick lagao (ek saath {MAX} tak) aur neeche se ek hi payment mein le lo. Har course <Money inr={fmtInr(SINGLE_INR)} usd={fmtUsd(SINGLE_USD)} />, 6 mahine access.</>}
            en={<>Don&rsquo;t need a whole Career Course? Tick courses from any Career Course (up to {MAX} at once) and buy them in one payment below. Each course <Money inr={fmtInr(SINGLE_INR)} usd={fmtUsd(SINGLE_USD)} />, 6 months of access.</>}
          />
        </p>
      )}

      <div className={`mt-6 grid gap-4 md:grid-cols-2 ${n > 0 ? "pb-40 sm:pb-28" : ""}`}>
        {paths.map((p) => (
          <section key={p.slug} id={p.slug} className="card scroll-mt-4 p-6">
            <div className="text-sm font-semibold text-coral-text"><T hi="Agar pasand hai:" en="If you like:" /> {p.interest}</div>
            <h2 className="mt-1 font-display text-xl font-bold">{p.name}</h2>
            <ol className="mt-3 space-y-1">
              {p.courses.map((c, i) => {
                const on = chosen.includes(c.num);
                const ok = isReady(c.num);
                const blocked = !ok || (!on && full);
                return (
                  <li key={c.num}>
                    <div className={`flex items-center gap-3 rounded-lg px-1 py-1.5 text-sm ${on ? "bg-coral-tint" : ""}`}>
                      {payments ? (
                        <input
                          type="checkbox"
                          checked={on}
                          disabled={blocked}
                          onChange={() => toggle(c.num)}
                          aria-label={`${c.title} chuno`}
                          className="h-5 w-5 flex-none cursor-pointer accent-coral disabled:cursor-not-allowed"
                        />
                      ) : null}
                      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-coral-tint text-xs font-bold text-coral-text">{i + 1}</span>
                      <Link href={`/courses/${c.slug}`} className="hover:underline">{c.title}</Link>
                      {!ok && <span className="flex-none rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-bold text-[#92400E]"><T hi="Jald aa raha hai" en="Coming soon" /></span>}
                      <span className="ml-auto flex-none text-xs text-ink-3">{c.weeks} <T hi="hafte" en="weeks" /></span>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-sm text-ink-2">Roles: {p.roles}</p>
            {payments && pathsOpen.includes(p.slug) && (
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/checkout?plan=career_path&path=${p.slug}`} className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">
                  <T hi="Yeh Career Course lo" en="Get this Career Course" />
                </Link>
              </div>
            )}
            {payments && !pathsOpen.includes(p.slug) && (
              <p className="mt-4 rounded-xl bg-[#FEF3C7] px-3 py-2 text-sm text-[#92400E]">
                <T
                  hi={`Poora Career Course (bundle) tab milega jab iske saare courses ready honge. Abhi ${p.courses.filter((c) => isReady(c.num)).length} / ${p.courses.length} ready. Ready courses upar tick karke alag le sakte ho.`}
                  en={`The full Career Course bundle opens when all its courses are ready. ${p.courses.filter((c) => isReady(c.num)).length} / ${p.courses.length} ready now. You can tick ready courses above and buy them singly.`}
                />
              </p>
            )}
          </section>
        ))}
      </div>

      {payments && n > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-3 bg-navy text-white shadow-[0_-8px_24px_rgba(30,33,72,0.25)]" role="region" aria-label="Chune hue courses">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
            <div className="min-w-0 basis-full sm:basis-auto sm:flex-1">
              <p className="font-semibold">
                <T hi={`${n} course chune`} en={`${n} course${n > 1 ? "s" : ""} selected`} />
                {" · "}
                <Money inr={fmtInr(n * SINGLE_INR)} usd={fmtUsd(n * SINGLE_USD)} />{" "}
                <span className="hidden text-sm font-normal text-[#C9CCE6] sm:inline">
                  {n > 1 && <>({fmtInr(SINGLE_INR)} × {n}) · </>}<T hi="GST shamil, har course 6 mahine" en="incl. GST, 6 months each" />
                </span>
              </p>
              <p className="hidden truncate text-xs text-[#C9CCE6] sm:block">{picked.map((c) => c.title).join(" · ")}</p>
              {coveredPath && (
                <p className="mt-1 text-xs text-[#FFD7D1]">
                  <T
                    hi={<>Isme poora <strong className="text-white">{coveredPath.name}</strong> Career Course aa gaya. Career Course plan <strong className="text-white">{fmtInr(PATH_INR)}</strong> mein 1 saal access aur career guidance deta hai.{" "}</>}
                    en={<>This covers the whole <strong className="text-white">{coveredPath.name}</strong> Career Course. The Career Course plan gives 1 year of access and career guidance for <strong className="text-white">{fmtInr(PATH_INR)}</strong>.{" "}</>}
                  />
                  <Link href={`/checkout?plan=career_path&path=${coveredPath.slug}`} className="font-semibold text-white underline"><T hi="Career Course lo" en="Get the Career Course" /></Link>
                </p>
              )}
              {full && <p className="mt-1 text-xs text-[#C9CCE6]"><T hi={`Ek order mein ${MAX} courses tak. Zyada chahiye toh Pick Any 10 lo.`} en={`Up to ${MAX} courses per order. Need more? Get Pick Any 10.`} /></p>}
            </div>
            <div className="flex w-full gap-2 sm:w-auto sm:flex-none">
              <button type="button" onClick={() => setChosen([])} className="min-h-11 rounded-xl border border-navy-3 px-4 text-sm font-semibold hover:border-coral">
                <T hi="Saaf karo" en="Clear" />
              </button>
              <Link href={checkoutHref} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-coral-dark px-5 text-sm font-bold text-white sm:flex-none">
                <T hi={n === 1 ? "Yeh course lo" : `Yeh ${n} courses lo`} en={n === 1 ? "Get this course" : `Get these ${n} courses`} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
