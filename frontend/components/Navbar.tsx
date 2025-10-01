"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Navbar() {
  const pathname = usePathname();
  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      className={clsx("btn-ghost", pathname === href && "bg-slate-800 text-white")}
      href={href}
    >
      {label}
    </Link>
  );

  return (
    <header className="border-b border-slate-800">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="text-lg font-semibold">Task Manager</Link>
        <nav className="flex gap-2">
          <NavLink href="/" label="Dashboard" />
          <NavLink href="/projects" label="Projects" />
          <NavLink href="/tasks" label="Tasks" />
        </nav>
      </div>
    </header>
  );
}
