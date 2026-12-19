import Image from "next/image";
import Link from "next/link";
import Nav from "./nav";

export default function Sidebar() {
  return (
    <aside className="sticky top-0 h-svh shrink-0 hidden lg:flex flex-col gap-6 w-64 border-r px-5 py-4 bg-card">
      <Link href="/dashboard" className="flex w-fit items-center gap-2">
        <Image src="/logo.svg" alt="" width={32} height={32} preload />
        <span className="text-2xl font-medium">Metricly</span>
      </Link>
      <Nav />
    </aside>
  );
}
