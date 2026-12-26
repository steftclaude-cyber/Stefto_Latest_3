"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/content";

/** Five services as a list on the left; the chosen one opens on the right */
export function ServicesTabs() {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];

  return (
    <div className="svc">
      <ol className="svc-list" role="tablist" aria-label="Services">
        {SERVICES.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={i === active}
              aria-controls="svc-panel"
              className={i === active ? "is-on" : ""}
              onClick={() => setActive(i)}
            >
              <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="svc-name">{item.name}</span>
              <span className="svc-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="svc-panel" id="svc-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} key={s.id}>
        <p className="svc-tag">Service {String(active + 1).padStart(2, "0")} of 05</p>
        <h3>{s.name}</h3>
        <p className="svc-line">{s.line}</p>
        <div className="svc-cols">
          {[
            ["You send", s.send],
            ["We do", s.work],
            ["You get", s.get],
          ].map(([title, items]) => (
            <div key={title as string}>
              <h4>{title as string}</h4>
              <ul>
                {(items as string[]).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a href="#contact" className="btn btn-accent">
          Ask about this service
        </a>
      </div>
    </div>
  );
}
