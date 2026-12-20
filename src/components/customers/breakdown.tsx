import { Card, CardTitle } from "@/components/card";
import { formatNumber, formatShare } from "@/lib/format";

type Props<T extends string> = {
  title: string;
  counts: Record<T, number>;
  colors: Record<T, string>;
};

export default function Breakdown<T extends string>({
  title,
  counts,
  colors,
}: Props<T>) {
  const keys = Object.keys(counts) as T[];
  const total = keys.reduce((sum, key) => sum + counts[key], 0);
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      <div
        aria-hidden="true"
        className="mt-2 flex h-3.5 gap-1 overflow-hidden rounded-full"
      >
        {keys.map(
          (key) =>
            counts[key] > 0 && (
              <span
                key={key}
                className={`rounded-xs ${colors[key]}`}
                style={{ flex: counts[key] }}
              />
            ),
        )}
      </div>
      <dl className="flex flex-1 flex-col justify-evenly divide-y text-sm">
        {keys.map((key) => (
          <div
            key={key}
            className="flex flex-1 items-center justify-between gap-2 py-3"
          >
            <dt className="flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${colors[key]}`} />
              {key}
            </dt>
            <dd className="flex gap-2 font-medium tabular-nums">
              {formatNumber(counts[key])}
              <span className="w-14 text-right font-normal text-muted-foreground">
                {formatShare(counts[key], total)}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
