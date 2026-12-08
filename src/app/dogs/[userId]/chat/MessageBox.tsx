"use client";

import { MessageDTO } from "@/types";
import clsx from "clsx";
import { timeAgo, transformImageUrl } from "@/lib/util";
import PresenceAvatar from "@/components/PresenceAvatar";

type Props = {
  message: MessageDTO;
  currentUserId: string;
};

export default function MessageBox({ message, currentUserId }: Props) {
  const isCurrentUserSender = message.senderId === currentUserId;

  return (
    <div className={clsx("flex items-end gap-2", isCurrentUserSender && "flex-row-reverse")}>
      <div className="shrink-0">
        <PresenceAvatar
          userId={message.senderId}
          src={transformImageUrl(message.senderImage)}
        />
      </div>
      <div
        className={clsx(
          "min-w-0 max-w-[min(80%,32rem)] px-3 py-2 text-sm [overflow-wrap:anywhere]",
          isCurrentUserSender
            ? "rounded-l-xl rounded-tr-xl bg-blue-100"
            : "rounded-r-xl rounded-tl-xl bg-green-100",
        )}
      >
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-semibold text-gray-900">{message.senderName}</span>
          <span className="text-xs text-gray-600">{message.created}</span>
        </div>
        <p className="mt-1 whitespace-pre-wrap text-gray-900">{message.text}</p>
        {message.dateRead && isCurrentUserSender && (
          <p className="mt-1 text-xs text-gray-600">Read {timeAgo(message.dateRead)}</p>
        )}
      </div>
    </div>
  );
}
