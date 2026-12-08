"use client";

import { MessageDTO } from "@/types";
import { truncateString } from "@/lib/util";
import {
  Button,
  Card,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@nextui-org/react";
import Link from "next/link";
import MessageTableCell from "./MessageTableCell";
import { useMessages } from "../hooks/useMessages";

type MessageTableProps = {
  initialMessages: MessageDTO[];
  nextCursor?: string;
};

export default function MessageTable({ initialMessages, nextCursor }: MessageTableProps) {
  const {
    columns,
    isOutbox,
    isDeleting,
    deleteMessage,
    getChatHref,
    selectRow,
    messages,
    loadMore,
    loadingMore,
    hasMore,
  } = useMessages(initialMessages, nextCursor);

  function renderCell(item: MessageDTO, columnKey: string) {
    return (
      <MessageTableCell
        item={item}
        columnKey={columnKey}
        isOutbox={isOutbox}
        deleteMessage={deleteMessage}
        isDeleting={isDeleting.loading && isDeleting.id === item.id}
      />
    );
  }

  return (
    <Card className="min-w-0">
      <div className="md:hidden">
        {messages.length === 0 ? (
          <p className="p-5 text-center text-default-600">No messages found</p>
        ) : (
          <ul className="divide-y divide-default-200" aria-label="Messages">
            {messages.map((item) => {
              const href = getChatHref(item);
              const rowContent = (
                <>
                  <div className={!item.dateRead && !isOutbox ? "font-semibold" : ""}>
                    {renderCell(item, isOutbox ? "recipientName" : "senderName")}
                    <p className="mt-2 text-sm [overflow-wrap:anywhere]">
                      {truncateString(item.text, 80)}
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-default-600">{item.created}</p>
                </>
              );

              return (
                <li key={item.id} className="flex items-center gap-1 px-2">
                  {href ? (
                    <Link href={href} className="min-w-0 flex-1 rounded-md px-2 py-3 hover:bg-default-100">
                      {rowContent}
                    </Link>
                  ) : (
                    <div className="min-w-0 flex-1 px-2 py-3">{rowContent}</div>
                  )}
                  {renderCell(item, "actions")}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <div className="hidden md:block">
        <Table
          aria-label="Table of messages"
          selectionMode="single"
          onRowAction={selectRow}
          shadow="none"
          classNames={{ table: "table-fixed", td: "[overflow-wrap:anywhere]" }}
        >
          <TableHeader columns={columns}>
            {(column) => (
              <TableColumn
                key={column.key}
                width={column.key === "text" ? "45%" : column.key === "actions" ? 72 : undefined}
              >
                {column.label}
              </TableColumn>
            )}
          </TableHeader>
          <TableBody items={messages} emptyContent="No messages found">
            {(item) => (
              <TableRow key={item.id} className="cursor-pointer">
                {(columnKey) => (
                  <TableCell className={!item.dateRead && !isOutbox ? "font-semibold" : undefined}>
                    {renderCell(item, String(columnKey))}
                  </TableCell>
                )}
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="px-4 pb-4 pt-2 md:text-right">
        <Button
          color="secondary"
          className="min-h-11 w-full md:w-auto"
          isLoading={loadingMore}
          isDisabled={!hasMore}
          onPress={loadMore}
        >
          {hasMore ? "Load more messages" : "All caught up!"}
        </Button>
      </div>
    </Card>
  );
}
