import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { Interval } from "@/data/periods";
const options: Interval[] = ["Daily", "Weekly", "Monthly", "Yearly"];
export default function PeriodSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Interval;
  onChange: (interval: Interval) => void;
}) {
  return (
    <Select
      value={value}
      onValueChange={(raw) => {
        const interval = options.find((option) => option === raw);
        if (interval) onChange(interval);
      }}
    >
      <SelectTrigger
        aria-label={`${label} period`}
        className="w-24 min-h-10 rounded-sm lg:min-h-8 border-border bg-card! text-xs"
      >
        <SelectValue>{value}</SelectValue>
      </SelectTrigger>
      <SelectContent
        position="popper"
        className="min-w-0 w-(--radix-select-trigger-width) rounded-sm"
      >
        <SelectGroup className="space-y-1">
          {options.map((period) => (
            <SelectItem
              key={period}
              value={period}
              className="rounded-sm pr-2 text-xs data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground [&>span:first-child]:hidden"
            >
              {period}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
