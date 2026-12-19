import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PeriodSelect({ label }: { label: string }) {
  return (
    <Select defaultValue="monthly">
      <SelectTrigger
        aria-label={`${label} period`}
        className="w-24 min-h-10 rounded-sm lg:min-h-8 border-border bg-card! text-xs"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        position="popper"
        className="min-w-0 w-(--radix-select-trigger-width) rounded-sm"
      >
        <SelectGroup className="space-y-1">
          {["Monthly", "Yearly"].map((period) => (
            <SelectItem
              key={period}
              value={period.toLowerCase()}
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
