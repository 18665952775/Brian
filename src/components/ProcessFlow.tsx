import type { CSSProperties } from "react";
import type { FlowStep, ProcessFlow as Flow } from "@/content/solution-flows";
import type { UiCopy } from "@/lib/i18n";

const pad = (no: number) => String(no).padStart(2, "0");

export function CertBadge({ label }: { label: string }) {
  return (
    <p className="cert-badge">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6l-8-3Z" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </svg>
      <span>{label}</span>
    </p>
  );
}

function Step({ flowId, step, copy }: { flowId: string; step: FlowStep; copy: UiCopy }) {
  const back = step.returnTo !== undefined && step.returnTo !== step.no;
  return (
    <li className="flow-step" id={`${flowId}-${step.no}`}>
      <div className="flow-node">
        <span className="flow-no">{pad(step.no)}</span>
        <span className="flow-name">{step.name}</span>
      </div>
      {step.repair ? (
        <div className={back ? "flow-branch is-back" : "flow-branch"}>
          <span className="flow-link">{copy.flowRepair}</span>
          <div className="flow-repair">
            <strong>{step.repair}</strong>
            {back ? (
              <a className="flow-return" href={`#${flowId}-${step.returnTo}`}>
                <span aria-hidden="true">↩ </span>
                {copy.flowReturn} {pad(step.returnTo ?? 0)} {step.returnName}
              </a>
            ) : (
              <span className="flow-return">
                <span aria-hidden="true">↩ </span>
                {copy.flowReturn} {step.returnName}
              </span>
            )}
          </div>
        </div>
      ) : null}
    </li>
  );
}

export function ProcessFlow({ flow, copy, alt = false }: { flow: Flow; copy: UiCopy; alt?: boolean }) {
  const steps = flow.stages.flatMap((stage) => stage.steps);
  const hasBack = steps.some((step) => step.returnTo !== undefined && step.returnTo !== step.no);
  const grouped = flow.stages.length > 1;
  const columns = Math.min(5, Math.max(...flow.stages.map((stage) => stage.steps.length)));

  return (
    <section className={alt ? "band alt flow-band" : "band flow-band"} id={flow.id} aria-labelledby={`${flow.id}-title`}>
      <div className="band-inner">
        <div className="section-head">
          <p className="kicker">{copy.flowCount.replace("{n}", String(flow.count))}</p>
          <h2 id={`${flow.id}-title`}>{flow.title}</h2>
          <p className="section-note">{flow.note}</p>
        </div>
        <ul className="flow-legend">
          <li className="is-step">{copy.flowStep}</li>
          <li className="is-repair">
            {copy.flowRepair} · {copy.flowReturnSame}
          </li>
          {hasBack ? (
            <li className="is-back">
              {copy.flowRepair} · {copy.flowReturnBack}
            </li>
          ) : null}
        </ul>
        <ol className={grouped ? "flow-stages" : "flow-stages is-single"} style={{ "--flow-cols": columns } as CSSProperties}>
          {flow.stages.map((stage, index) => (
            <li className="flow-stage" key={stage.steps[0].no}>
              {stage.name ? (
                <div className="flow-stage-head">
                  <span className="flow-stage-index">{copy.flowStage.replace("{n}", String(index + 1))}</span>
                  <h3>{stage.name}</h3>
                  <span className="flow-stage-range">
                    {pad(stage.steps[0].no)}–{pad(stage.steps[stage.steps.length - 1].no)}
                  </span>
                </div>
              ) : null}
              <ol className="flow-steps" start={stage.steps[0].no}>
                {stage.steps.map((step) => (
                  <Step flowId={flow.id} step={step} copy={copy} key={step.no} />
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
