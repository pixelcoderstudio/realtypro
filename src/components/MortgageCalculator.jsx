import { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import { RotateCcw, Info, X, Bookmark } from "lucide-react";
import { fmtMoney } from "../utils/format";
import { Field } from "./UI";

const FREQ = {
  monthly: { label: "Monthly", perYear: 12 },
  "bi-weekly": { label: "Fortnightly", perYear: 26 },
  weekly: { label: "Weekly", perYear: 52 },
};

export function useMortgage({ price, downPct, rate, years, frequency }) {
  return useMemo(() => {
    const down = (price * downPct) / 100;
    const principal = Math.max(0, price - down);
    const perYear = FREQ[frequency].perYear;
    const r = rate / 100 / perYear;
    const n = Math.round(years * perYear);
    const payment = r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
    const totalRepayment = payment * n;
    const totalInterest = totalRepayment - principal;

    let balance = principal;
    const schedule = [];
    let cumInterest = 0;
    for (let y = 1; y <= years; y += 1) {
      let yearInterest = 0;
      let yearPrincipal = 0;
      for (let p = 0; p < perYear && balance > 0.01; p += 1) {
        const interest = balance * r;
        const principalPaid = Math.min(payment - interest, balance);
        balance -= principalPaid;
        yearInterest += interest;
        yearPrincipal += principalPaid;
      }
      cumInterest += yearInterest;
      schedule.push({
        year: `Yr ${y}`,
        principal: Math.round(yearPrincipal),
        interest: Math.round(yearInterest),
        balance: Math.round(Math.max(0, balance)),
        cumInterest: Math.round(cumInterest),
      });
    }

    return {
      down,
      principal,
      payment,
      totalRepayment,
      totalInterest,
      schedule,
      perYear,
      periods: n,
    };
  }, [price, downPct, rate, years, frequency]);
}

function SummaryRow({ label, value, accent }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4">
      <span className="t-caps-sm muted">{label}</span>
      <span className={`display num text-[1.35rem] ${accent ? "gold" : ""}`}>{value}</span>
    </div>
  );
}

export default function MortgageCalculator({ initialPrice = 1250000 }) {
  const [price, setPrice] = useState(initialPrice);
  const [downPct, setDownPct] = useState(25);
  const [rate, setRate] = useState(5.2);
  const [years, setYears] = useState(25);
  const [frequency, setFrequency] = useState("monthly");

  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem("realtypro.scenarios") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("realtypro.scenarios", JSON.stringify(saved));
    } catch {
      /* storage unavailable */
    }
  }, [saved]);

  const result = useMortgage({ price, downPct, rate, years, frequency });

  const reset = () => {
    setPrice(initialPrice);
    setDownPct(25);
    setRate(5.2);
    setYears(25);
    setFrequency("monthly");
  };

  const saveScenario = () => {
    setSaved((prev) =>
      [
        {
          id: Date.now(),
          price,
          downPct,
          rate,
          years,
          frequency,
          payment: Math.round(result.payment),
        },
        ...prev,
      ].slice(0, 6)
    );
  };

  const loadScenario = (s) => {
    setPrice(s.price);
    setDownPct(s.downPct);
    setRate(s.rate);
    setYears(s.years);
    setFrequency(s.frequency);
  };

  const principalPct = result.totalRepayment ? (result.principal / result.totalRepayment) * 100 : 0;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* inputs */}
      <div className="col-span-1 lg:col-span-5">
        <div className="panel hair-soft border p-7 sm:p-9">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <p className="t-caps gold">Estimate your finance</p>
              <h3 className="display mt-2 text-[1.9rem] leading-tight">Mortgage calculator</h3>
            </div>
            <button onClick={reset} className="btn btn-ghost btn-sm shrink-0" title="Reset calculator">
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <div className="space-y-6">
            <Field label="Property price (USD)" required>
              <input
                type="number"
                min="50000"
                step="10000"
                className="field num"
                value={price}
                onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
              />
            </Field>

            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <span className="t-caps-sm muted">Down payment</span>
                <span className="num text-[0.95rem]">
                  {downPct}% · {fmtMoney(result.down)}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                step="1"
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                aria-label="Down payment percentage"
              />
              <div className="t-caps-sm muted mt-2 flex justify-between">
                <span>5%</span>
                <span>80%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Interest rate (% p.a.)" required>
                <input
                  type="number"
                  min="0"
                  max="25"
                  step="0.1"
                  className="field num"
                  value={rate}
                  onChange={(e) => setRate(Math.min(25, Math.max(0, Number(e.target.value))))}
                />
              </Field>
              <Field label="Loan term (years)" required>
                <select className="field num" value={years} onChange={(e) => setYears(Number(e.target.value))}>
                  {[5, 10, 15, 20, 25, 30, 35].map((y) => (
                    <option key={y} value={y}>
                      {y} years
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Payment frequency">
              <select className="field" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
                {Object.entries(FREQ).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="mt-8 flex items-start gap-3 border border-[var(--gold)] p-4">
            <Info size={16} className="gold mt-0.5 shrink-0" />
            <p className="muted text-[0.78rem] leading-relaxed">
              Figures are estimates only and exclude taxes, insurance, arrangement fees and service charges. Adjust the
              assumptions above to model your own scenario — nothing you enter leaves your browser.
            </p>
          </div>
        </div>

        {/* saved scenarios */}
        <div className="panel hair-soft mt-6 border p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="t-caps gold flex items-center gap-2">
              <Bookmark size={13} /> Saved scenarios
            </p>
            <button onClick={saveScenario} className="btn btn-ghost btn-sm">
              Save current
            </button>
          </div>
          {saved.length === 0 ? (
            <p className="muted mt-4 text-[0.85rem] leading-relaxed">
              No saved scenarios yet. Tune the calculator, then save the figures you want to compare later — they are
              stored in this browser only.
            </p>
          ) : (
            <ul className="mt-4">
              {saved.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-3 last:border-0">
                  <button onClick={() => loadScenario(s)} className="min-w-0 text-left" title="Load this scenario">
                    <span className="num block text-[0.95rem]">
                      {fmtMoney(s.payment)}
                      <span className="muted text-[0.75rem]"> / {FREQ[s.frequency].label.toLowerCase()}</span>
                    </span>
                    <span className="muted num block text-[0.75rem]">
                      {fmtMoney(s.price)} · {s.downPct}% down · {s.rate}% · {s.years}y
                    </span>
                  </button>
                  <button
                    onClick={() => setSaved((prev) => prev.filter((x) => x.id !== s.id))}
                    aria-label="Delete saved scenario"
                    className="muted shrink-0 transition-colors hover:text-[#b4523f]"
                  >
                    <X size={15} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* results */}
      <div className="col-span-1 lg:col-span-7">
        <div className="grid grid-cols-2 gap-5">
          <div className="panel border border-[var(--gold)] p-6">
            <p className="t-caps-sm muted">Estimated {FREQ[frequency].label.toLowerCase()} payment</p>
            <p className="display num mt-3 text-[2.45rem] leading-none">{fmtMoney(Math.round(result.payment))}</p>
            <div className="rule-gold my-4" />
            <p className="muted text-[0.8rem]">
              Loan amount <span className="num ink">{fmtMoney(result.principal)}</span> over {years} years ({result.periods}{" "}
              payments)
            </p>
          </div>
          <div className="panel hair-soft border p-6">
            <SummaryRow label="Total interest" value={fmtMoney(Math.round(result.totalInterest))} accent />
            <SummaryRow label="Total repayment" value={fmtMoney(Math.round(result.totalRepayment))} />
            <SummaryRow label="Deposit required" value={fmtMoney(Math.round(result.down))} />
          </div>
        </div>

        <div className="panel hair-soft mt-6 border p-6 sm:p-7">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="t-caps gold">Amortisation</p>
              <h4 className="display mt-2 text-[1.5rem]">Annual principal & interest</h4>
            </div>
            <div className="flex items-center gap-5">
              <span className="t-caps-sm muted flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5" style={{ background: "var(--gold)" }} /> Principal
              </span>
              <span className="t-caps-sm muted flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5" style={{ background: "var(--navy)" }} /> Interest
              </span>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={result.schedule} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="year" tickLine={false} axisLine={{ stroke: "var(--line)" }} interval={Math.max(0, Math.floor(years / 8))} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)}
                />
                <Tooltip
                  cursor={{ fill: "rgba(197,164,109,0.12)" }}
                  contentStyle={{
                    background: "var(--panel)",
                    border: "1px solid var(--line)",
                    borderRadius: 2,
                    fontSize: 12,
                    color: "var(--ink)",
                  }}
                  formatter={(value, name) => [fmtMoney(value), name === "principal" ? "Principal" : name === "interest" ? "Interest" : "Balance"]}
                />
                <Legend wrapperStyle={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" }} />
                <Bar dataKey="principal" stackId="pay" fill="var(--gold)" animationDuration={900} />
                <Bar dataKey="interest" stackId="pay" fill="var(--navy)" animationDuration={1100} />
                <Line dataKey="balance" stroke="var(--green)" strokeWidth={1.8} dot={false} animationDuration={1300} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8">
            <div className="mb-3 flex items-baseline justify-between">
              <p className="t-caps muted">Payment breakdown</p>
              <p className="num text-[0.85rem]">
                <span className="gold">{principalPct.toFixed(1)}%</span> principal ·{" "}
                <span>{(100 - principalPct).toFixed(1)}%</span> interest
              </p>
            </div>
            <div className="flex h-3 w-full overflow-hidden">
              <div style={{ width: `${principalPct}%`, background: "var(--gold)" }} />
              <div style={{ width: `${100 - principalPct}%`, background: "var(--navy)" }} />
            </div>
            <div className="mt-3 flex justify-between">
              <p className="t-caps-sm muted">{fmtMoney(Math.round(result.principal))} borrowed</p>
              <p className="t-caps-sm muted">{fmtMoney(Math.round(result.totalInterest))} interest</p>
            </div>
          </div>
        </div>

        <div className="panel hair-soft mt-6 border p-6 sm:p-7">
          <p className="t-caps gold">Cumulative interest paid</p>
          <h4 className="display mt-2 text-[1.5rem]">What the loan costs over time</h4>
          <div className="h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={result.schedule} margin={{ top: 12, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="interestFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--gold)" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="var(--gold)" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="year" tickLine={false} axisLine={{ stroke: "var(--line)" }} interval={Math.max(0, Math.floor(years / 8))} />
                <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)} />
                <Tooltip
                  contentStyle={{
                    background: "var(--panel)",
                    border: "1px solid var(--line)",
                    borderRadius: 2,
                    fontSize: 12,
                    color: "var(--ink)",
                  }}
                  formatter={(value) => [fmtMoney(value), "Cumulative interest"]}
                />
                <Area type="monotone" dataKey="cumInterest" stroke="var(--gold)" strokeWidth={2} fill="url(#interestFill)" animationDuration={1100} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
