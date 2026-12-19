import { Separator } from "@/components/ui/separator";
import { accountLinks, primaryLinks, type NavItem } from "./navigation";
import NavLink from "./nav-item";

type Props = { onNavigate?: () => void };

function NavGroup({ links, onNavigate }: Props & { links: NavItem[] }) {
  return (
    <div className="flex flex-col gap-2">
      {links.map(({ name, href, Icon }) =>
        href ? (
          <NavLink key={name} name={name} href={href} onNavigate={onNavigate}>
            <Icon className="size-5" aria-hidden="true" />
          </NavLink>
        ) : (
          <span
            key={name}
            className="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground"
          >
            <Icon className="size-5" aria-hidden="true" />
            {name}
            <span className="ml-auto text-xs">Soon</span>
          </span>
        ),
      )}
    </div>
  );
}

export default function Nav({ onNavigate }: Props) {
  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-4">
      <NavGroup links={primaryLinks} onNavigate={onNavigate} />
      <Separator />
      <NavGroup links={accountLinks} onNavigate={onNavigate} />
    </nav>
  );
}
