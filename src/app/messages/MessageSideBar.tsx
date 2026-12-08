"use client";

import { Chip } from "@nextui-org/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { GoInbox } from "react-icons/go";
import { MdOutlineOutbox } from "react-icons/md";
import useMessageStore from "../hooks/useMessageStore";

const items = [
  { key: "inbox", label: "Inbox", icon: GoInbox },
  { key: "outbox", label: "Outbox", icon: MdOutlineOutbox },
];

export default function MessageSideBar() {
  const unreadCount = useMessageStore((state) => state.unreadCount);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const selected = searchParams.get("container") === "outbox" ? "outbox" : "inbox";

  return (
    <nav aria-label="Message folders" className="grid grid-cols-2 gap-1 rounded-lg p-1 shadow-md lg:grid-cols-1">
      {items.map(({ key, icon: Icon, label }) => (
        <Link
          key={key}
          href={`${pathname}?container=${key}`}
          replace
          aria-current={selected === key ? "page" : undefined}
          className="flex min-h-11 items-center gap-2 rounded-md px-2 text-sm hover:bg-default-100 aria-[current=page]:bg-secondary-100 aria-[current=page]:font-semibold sm:px-3 sm:text-base"
        >
          <Icon aria-hidden="true" className="size-5 shrink-0" />
          <span>{label}</span>
          {key === "inbox" && unreadCount > 0 && (
            <Chip size="sm" className="ml-auto">{unreadCount}</Chip>
          )}
        </Link>
      ))}
    </nav>
  );
}
