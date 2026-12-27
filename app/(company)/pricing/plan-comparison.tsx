"use client";

import { Fragment, useState, type ReactNode } from "react";
import { plans } from "./catalog";
import { moduleFeatures } from "./module-features";

const groups = [
  {
    id: "overview",
    title: "امکانات کلی طرح‌ها",
    draft: false,
    rows: plans.flatMap((plan, firstTier) =>
      plan.features.map((feature) => ({ feature, firstTier })),
    ),
  },
  ...moduleFeatures.map(({ id, title, basic, standard }) => ({
    id,
    title,
    draft: true,
    rows: [
      ...basic.map((feature) => ({ feature, firstTier: 1 })),
      ...standard.map((feature) => ({ feature, firstTier: 2 })),
    ],
  })),
];

function FoldCell({ children }: { children: ReactNode }) {
  return (
    <div className="r-plan-comparison-fold">
      <div><div>{children}</div></div>
    </div>
  );
}

export function PlanComparison() {
  const [collapsedModules, setCollapsedModules] = useState<string[]>([]);

  function toggleModule(id: string) {
    setCollapsedModules((closed) => closed.includes(id) ? closed.filter((item) => item !== id) : [...closed, id]);
  }

  return (
    <section className="r-plan-comparison" aria-labelledby="plan-comparison-title">
      <h2 id="plan-comparison-title">مقایسهٔ امکانات طرح‌ها</h2>
      <p id="plan-comparison-key">تیک سبز یعنی امکان برای طرح فهرست شده است. تیک‌های بخش‌های پیشنهادی هنوز نهایی نیستند. خط تیره یعنی امکان برای طرح ذکر نشده است.</p>
      <p>برای باز یا بسته کردن جزئیات، عنوان ماژول را انتخاب کنید. در موبایل، برای دیدن همهٔ طرح‌ها جدول را به طرفین بکشید.</p>
      <div className="r-plan-comparison-scroll" role="region" aria-labelledby="plan-comparison-title" tabIndex={0}>
        <table aria-labelledby="plan-comparison-title" aria-describedby="plan-comparison-key">
          <thead>
            <tr>
              <th scope="col">امکانات</th>
              {plans.map((plan) => <th key={plan.id} scope="col">{plan.title}</th>)}
            </tr>
          </thead>
          {groups.map(({ id, title, draft, rows }) => {
            const expanded = !collapsedModules.includes(id);
            const titleId = `plan-module-${id}`;
            const rowsId = `${titleId}-rows`;
            return (
              <Fragment key={id}>
                <tbody>
                  <tr className="r-plan-comparison-group">
                    <th scope="row" id={titleId}>
                      {draft ? (
                        <button type="button" aria-expanded={expanded} aria-controls={rowsId} onClick={() => toggleModule(id)}>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{title}<span className="r-plan-comparison-draft-label">پیشنهادی</span></span>
                        </button>
                      ) : title}
                    </th>
                    <td colSpan={plans.length} aria-hidden="true" />
                  </tr>
                </tbody>
                <tbody id={rowsId} aria-labelledby={titleId} className="r-plan-comparison-rows"
                  data-expanded={expanded} inert={!expanded}>
                  {rows.map(({ feature, firstTier }) => (
                    <tr key={feature}>
                      <th scope="row"><FoldCell>{feature}</FoldCell></th>
                      {plans.map((plan, index) => {
                        const included = index >= firstTier;
                        return (
                          <td key={plan.id}>
                            <FoldCell>
                              <span className={included ? "r-plan-comparison-check" : undefined} aria-hidden="true">
                                {included ? "✓" : "—"}
                              </span>
                              <span className="r-pricing-sr">
                                {included ? (draft ? "پیشنهاد شده" : "در طرح وجود دارد") : "ذکر نشده است"}
                              </span>
                            </FoldCell>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </Fragment>
            );
          })}
        </table>
      </div>
    </section>
  );
}
