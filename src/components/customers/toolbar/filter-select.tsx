import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { SelectOption } from "./options";

type Props<T extends string> = {
  label: string;
  defaultValue: NoInfer<T>;
  options: readonly SelectOption<T>[];
  className?: string;
};

export default function FilterSelect<T extends string>({
  label,
  defaultValue,
  options,
  className,
}: Props<T>) {
  return (
    <Select defaultValue={defaultValue}>
      <SelectTrigger
        aria-label={label}
        className={cn(
          "w-45 shrink-0 border-border bg-card! rounded-sm [&_span>svg]:hidden",
          className,
        )}
      >
        <div className="flex gap-2">
          <span className="text-muted-foreground">{label}:</span>
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent
        position="popper"
        className="w-(--radix-select-trigger-width) rounded-sm shadow-xl"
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
