import { Separator } from "@/components/ui/separator";
import { accountLinks, primaryLinks, type NavItem } from "./navigation";
import NavLink from "./nav-item";

function NavGroup({ links }: { links: NavItem[] }) {
  return (
    <div className="flex flex-col gap-2">
      {links.map(({ name, href, Icon }) => (
        <NavLink key={href} name={name} href={href}>
          <Icon className="size-5" aria-hidden="true" />
        </NavLink>
      ))}
    </div>
  );
}

export default function Nav() {
  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-4">
      <NavGroup links={primaryLinks} />
      <Separator />
      <NavGroup links={accountLinks} />
    </nav>
  );
}
