import type { SectionHeading } from "@/types/common";
import { Lines } from "./Lines";

/** Standard eyebrow + title + intro header used by most sections. */
export function SectionHead({ heading }: { heading: SectionHeading }) {
  return (
    <div className="head">
      <div>
        <div className="tag" data-r="">{heading.eyebrow}</div>
        <h2 className="title" data-r=""><Lines lines={heading.title} /></h2>
      </div>
      {heading.intro && <p className="intro" data-r="">{heading.intro}</p>}
    </div>
  );
}
