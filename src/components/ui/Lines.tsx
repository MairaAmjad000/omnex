import { Fragment } from "react";

/** Renders heading lines separated by <br />. */
export function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={`${i}-${line}`}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}
