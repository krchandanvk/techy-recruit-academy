import { T } from "@/components/T";
import type { CareerScope } from "@/data/career-scope";

// Career scope block: why it helps, roles, CTC by experience, company types, cities, growth, sources.
// Used on the course page and in the printable brochure.
export function CareerScopeBlock({ scope, compact = false }: { scope: CareerScope; compact?: boolean }) {
  const h = compact ? "mt-4 font-display text-base font-bold" : "mt-5 font-display text-lg font-bold";
  return (
    <div>
      <h3 className={h.replace("mt-5 ", "").replace("mt-4 ", "")}><T hi="Job paane mein kaise madad karega" en="How it helps you get a job" /></h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
        {scope.whyItHelps.map((b, i) => <li key={i}><T hi={b.hi} en={b.en} /></li>)}
      </ul>

      <h3 className={h}><T hi="Job roles" en="Job roles" /></h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {scope.roles.map((r) => <span key={r} className="rounded-full border border-slate-300 px-3 py-1 text-sm">{r}</span>)}
      </div>

      {scope.ctc && (
        <>
          <h3 className={h}><T hi="Salary (CTC/saal, approx)" en="Salary (CTC per year, approx)" /></h3>
          <ul className="mt-2 space-y-2 sm:hidden">
            {scope.ctc.map((r) => (
              <li key={r.title} className="rounded-xl bg-page p-3 text-sm">
                <div className="font-semibold">{r.title}</div>
                <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
                  <dt className="text-ink-3"><T hi="Fresher" en="Fresher" /></dt><dd>{r.fresher}</dd>
                  <dt className="text-ink-3"><T hi="~3 saal" en="~3 yrs" /></dt><dd>{r.mid}</dd>
                  <dt className="text-ink-3"><T hi="5+ saal" en="5+ yrs" /></dt><dd>{r.senior}</dd>
                </dl>
              </li>
            ))}
          </ul>
          <div className="mt-2 hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-300">
                  <th className="py-2 pr-3">Role</th>
                  <th className="py-2 pr-3"><T hi="Fresher (0-1 saal)" en="Fresher (0-1 yr)" /></th>
                  <th className="py-2 pr-3"><T hi="~3 saal" en="~3 yrs" /></th>
                  <th className="py-2"><T hi="5+ saal" en="5+ yrs" /></th>
                </tr>
              </thead>
              <tbody>
                {scope.ctc.map((r) => (
                  <tr key={r.title} className="border-b border-slate-200">
                    <td className="py-2 pr-3 font-semibold">{r.title}</td>
                    <td className="py-2 pr-3">{r.fresher}</td>
                    <td className="py-2 pr-3">{r.mid}</td>
                    <td className="py-2">{r.senior}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {scope.ctcNote && <p className="mt-2 text-sm text-ink-2"><T hi={scope.ctcNote.hi} en={scope.ctcNote.en} /></p>}

      <h3 className={h}><T hi="Growth: saal dar saal" en="Growth over the years" /></h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
        {scope.growth.map((b, i) => <li key={i}><T hi={b.hi} en={b.en} /></li>)}
      </ul>

      <h3 className={h}><T hi="Kaun si companies hire karti hain" en="Who hires" /></h3>
      <p className="mt-2 text-ink-2"><strong><T hi="Company types: " en="Company types: " /></strong>{scope.companyTypes.join(", ")}</p>
      {scope.exampleCompanies && (
        <p className="mt-1 text-ink-2"><strong><T hi="Example employers: " en="Example employers: " /></strong>{scope.exampleCompanies.join(", ")}</p>
      )}
      <p className="mt-1 text-ink-2"><strong><T hi="Top hiring cities: " en="Top hiring cities: " /></strong>{scope.cities.join(", ")}</p>

      <p className="mt-4 text-xs text-ink-2">
        <T
          hi="Salary public, self-reported data se approx range hai; company, city aur skill ke hisaab se badalti hai. Companies sirf examples hain, placement guarantee nahi."
          en="Salaries are approximate ranges from public, self-reported data and vary by company, city and skill. Companies are examples only, not a placement guarantee."
        />
        {scope.sources.length > 0 && (
          <>
            {" "}<T hi="Source:" en="Sources:" />{" "}
            {scope.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && "; "}
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a> ({s.asOf})
              </span>
            ))}
          </>
        )}
      </p>
    </div>
  );
}
