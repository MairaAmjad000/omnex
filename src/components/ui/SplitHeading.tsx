import { Fragment } from "react";
import { cssVars } from "@/lib/css";

/** Letter-split <h1> used by page heroes (kept so the CSS reveal hooks keep working). */
export function SplitHeading({ lines }: { lines: string[] }) {
  return (
    <h1 aria-label={lines.join(" ").replace(/\u00a0/g, " ")}>
      {lines.map((line, li) => {
        let pos = 0;
        return (
          <span key={`${li}-${line}`} className={li === 0 ? "l" : "l l2"} aria-hidden="true">
            {line.split(" ").map((word, wi, all) => {
              const start = pos;
              pos += word.length + 1;
              return (
                <Fragment key={`${wi}-${word}`}>
                  <span className="w">
                    {[...word].map((ch, ci) => (
                      <span key={ci} className="c" style={cssVars({ "--i": start + ci })}>
                        {ch}
                      </span>
                    ))}
                  </span>
                  {wi < all.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
