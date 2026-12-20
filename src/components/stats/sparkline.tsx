import { useId } from "react";
import type { Metric } from "@/types/analytics";
import { sparkline } from "@/lib/sparkline";

type Props = {
  data: Metric["trend"];
  color: string;
  description: string;
};

export default function Sparkline({ data, color, description }: Props) {
  const gradient = useId();
  const shape = sparkline(data.map((point) => point.value));
  if (!shape) return null;
  const { path, width, end } = shape;

  return (
    <div
      role="img"
      aria-label={description}
      title={description}
      className="col-start-2 row-start-2 h-8 w-full min-w-0 max-w-36 justify-self-end px-[3px] py-1 @min-[11rem]/metric:row-start-1 @min-[11rem]/metric:h-10 @min-[15rem]/metric:h-12"
    >
      <svg aria-hidden="true" className="size-full overflow-visible">
        <svg viewBox={`0 0 ${width} 100`} preserveAspectRatio="none" overflow="visible">
          <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor={color} stopOpacity={0.26} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </linearGradient>
          <path d={`${path}V100H0Z`} fill={`url(#${gradient})`} />
          <path
            d={path}
            vectorEffect="non-scaling-stroke"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <circle cx="100%" cy={`${end}%`} r={2.5} fill={color} />
      </svg>
    </div>
  );
}
