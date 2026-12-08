"use client";

import useMessageStore from "@/app/hooks/useMessageStore";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  label: string;
};

export default function NavLink({ href, label }: NavLinkProps) {
  const pathname = usePathname();
  const unreadCount = useMessageStore((state) => state.unreadCount);
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <li>
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className="flex min-h-11 items-center gap-1 rounded-md px-2 font-semibold text-gray-900 hover:bg-black/10 aria-[current=page]:bg-black/10 lg:text-xl lg:uppercase"
      >
        {label}
        {href === "/messages" && unreadCount > 0 && <span>({unreadCount})</span>}
      </Link>
    </li>
  );
}
