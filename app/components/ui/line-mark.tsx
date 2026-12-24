import type { LineKind } from "../../lib/demo";
import { Ion } from "./ionicons";

/** The app's leading symbol for each kind of report line. */
export function LineMark({ kind }: { kind: LineKind }) {
  if (kind === "summary") {
    return (
      <span aria-hidden="true" className="grid h-5 place-items-center">
        <span className="size-2 rounded-full bg-primary" />
      </span>
    );
  }
  const icon = kind === "action" ? "square-outline" : kind === "decision" ? "checkmark-circle" : "help-circle-outline";
  return <Ion name={icon} size={20} className="text-primary" />;
}
