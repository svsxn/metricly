import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowDownWideNarrowIcon,
  LayersIcon,
  CircleDotIcon,
} from "lucide-react";
import type { SelectOption } from "./options";

type Props<T extends string> = {
  label: "Plan" | "Status" | "Sort";
  value: NoInfer<T>;
  onChange: (value: T) => void;
  options: readonly SelectOption<T>[];
};

export default function FilterSelect<T extends string>({
  label,
  value,
  onChange,
  options,
}: Props<T>) {
  const Icon = {
    Plan: LayersIcon,
    Status: CircleDotIcon,
    Sort: ArrowDownWideNarrowIcon,
  }[label];
  return (
    <Select
      value={value}
      onValueChange={(raw) => {
        const option = options.find((item) => item.value === raw);
        if (option) onChange(option.value);
      }}
    >
      <SelectTrigger
        aria-label={label}
        className="min-h-10 w-full min-w-0 rounded-lg bg-card! hover:bg-muted! lg:min-h-9 [&_span>svg]:hidden"
      >
        <div className="flex items-center gap-2 text-[13px]">
          <Icon className="hidden size-4 text-muted-foreground @min-[19rem]/toolbar:@max-[28rem]/toolbar:block @min-[43rem]/toolbar:block" />
          <SelectValue>
            {options.find((item) => item.value === value)?.label}
          </SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent
        position="popper"
        className="min-w-40 w-(--radix-select-trigger-width) rounded-lg shadow-xl"
      >
        <div className="p-1.5">
          {options.map((option) => {
            const Icon = option.icon;

            return (
              <SelectItem
                key={option.value}
                value={option.value}
                className="rounded-sm px-3 py-2"
              >
                <Icon className="size-4 text-muted-foreground" />
                <span>{option.label}</span>
              </SelectItem>
            );
          })}
        </div>
      </SelectContent>
    </Select>
  );
}
