import { BellIcon, DownloadIcon, RotateCwIcon, SearchIcon } from "lucide-react";
import { Button } from "../ui/button";
import DatePicker from "./date-picker";

type Props = {
  title: string;
  description: string;
};

export default function Header({ title, description }: Props) {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:justify-between">
      <div className="flex flex-col justify-end">
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-col lg:items-end lg:gap-6">
        <div className="hidden gap-6 items-center lg:flex" aria-hidden="true">
          <SearchIcon />
          <BellIcon />
          <div className="size-8 rounded-full bg-accent flex items-center justify-center">
            S
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <DatePicker />
          <Button
            disabled
            aria-label="Refresh"
            variant="outline"
            className="size-10 rounded-sm p-0 transition-colors disabled:opacity-75 sm:h-9 sm:w-auto sm:px-3"
          >
            <RotateCwIcon /> <span className="hidden sm:inline">Refresh</span>
          </Button>
          <Button
            disabled
            aria-label="Export"
            className="size-10 rounded-sm p-0 transition-colors disabled:opacity-75 sm:h-9 sm:w-auto sm:px-3"
          >
            <DownloadIcon /> <span className="hidden sm:inline">Export</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
