import { Fragment } from "react";

/**
 * Splits text into words (or letters) that reveal one after another.
 * Inside <Reveal variant="words"> they wait for the scroll; with `onLoad`
 * they play as soon as the page loads (for the hero).
 */
export function Words({
  text,
  start = 0,
  step = 45,
  letters = false,
  onLoad = false,
  className,
}: {
  text: string;
  start?: number;
  step?: number;
  letters?: boolean;
  onLoad?: boolean;
  className?: string;
}) {
  const parts = letters ? Array.from(text) : text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.map((p, i) => (
          <Fragment key={i}>
            <span
              className={`${onLoad ? "word-load" : "word"} ${className ?? ""}`}
              style={{ "--i": `${start + i * step}ms` } as React.CSSProperties}
            >
              {p}
            </span>
            {!letters && i < parts.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </>
  );
}
