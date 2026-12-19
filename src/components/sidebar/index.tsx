import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./mobile-menu";
import Nav from "./nav";

function Brand() {
  return (
    <Link
      href="/dashboard"
      className="flex w-fit items-center gap-2 rounded-sm"
    >
      <Image
        src="/logo.svg"
        alt=""
        width={58}
        height={64}
        className="h-auto w-6 lg:w-8"
        preload
      />
      <span className="text-xl font-medium lg:text-2xl">Metricly</span>
    </Link>
  );
}

export default function Sidebar() {
  return (
    <>
      <div className="flex items-center justify-between border-b bg-card px-4 py-2 sm:px-6 lg:hidden">
        <Brand />
        <MobileMenu />
      </div>
      <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col gap-6 overflow-y-auto border-r bg-card px-4 py-4 lg:flex xl:w-64 xl:px-5">
        <Brand />
        <Nav />
      </aside>
    </>
  );
}
