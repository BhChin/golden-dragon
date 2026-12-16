import { Fragment } from "react";

/** Copy with fixed line breaks, one block per line. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line) => (
        // The trailing space keeps words apart for screen readers and copied text.
        <Fragment key={line}>
          <span className="block">{line}</span>{" "}
        </Fragment>
      ))}
    </>
  );
}
