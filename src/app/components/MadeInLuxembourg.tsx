import madeInLux from "../../assets/made-in-luxembourg.svg";

/**
 * Official "Made in Luxembourg" certification label.
 * Rendered as a CSS mask so it recolors via the current text color
 * (adapts to light/dark). Control size via className (set width + height).
 */
import { useT } from "../../lib/useT";

export default function MadeInLuxembourg({
  className = "",
  decorative = false,
}: {
  className?: string;
  /** True where the label's name is already written next to it (hero). */
  decorative?: boolean;
}) {
  const t = useT();

  return (
    <div
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": t.site.madeInLabel })}
      className={className}
      style={{
        backgroundColor: "currentColor",
        WebkitMaskImage: `url(${madeInLux})`,
        maskImage: `url(${madeInLux})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
