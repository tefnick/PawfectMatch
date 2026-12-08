import PresenceAvatar from "@/components/PresenceAvatar";
import { truncateString } from "@/lib/util";
import { MessageDTO } from "@/types";
import { Button, ButtonProps, useDisclosure } from "@nextui-org/react";
import React from "react";
import { AiFillDelete } from "react-icons/ai";
import AppModal from "@/components/AppModal";

type Props = {
  item: MessageDTO;
  columnKey: string;
  isOutbox: boolean;
  deleteMessage: (message: MessageDTO) => void;
  isDeleting: boolean;
};

export default function MessageTableCell({
  item,
  columnKey,
  isOutbox,
  deleteMessage,
  isDeleting,
}: Props) {
  const cellValue = item[columnKey as keyof MessageDTO];
  const { isOpen, onOpen, onClose } = useDisclosure();

  const footerButtons: ButtonProps[] = [
    { color: "default", onPress: onClose, children: "Cancel" },
    {
      color: "danger",
      onPress: () => {
        onClose();
        deleteMessage(item);
      },
      children: "Delete",
    },
  ];

  switch (columnKey) {
    case "recipientName":
    case "senderName":
      return (
        <div className="flex min-w-0 items-center gap-2 [overflow-wrap:anywhere]">
          <PresenceAvatar
            userId={isOutbox ? item.recipientId : item.senderId}
            src={isOutbox ? item.recipientImage : item.senderImage}
          />
          <span className="min-w-0">{cellValue || "Deleted account"}</span>
        </div>
      );
    case "text":
      return <div>{truncateString(cellValue, 80)}</div>;
    case "created":
      return <div>{cellValue}</div>;
    default:
      return (
        <>
          <Button
            isIconOnly
            variant="light"
            onPress={onOpen}
            aria-label="Delete message"
            className="size-11 min-w-11 shrink-0"
            isLoading={isDeleting}
          >
            <AiFillDelete size={24} className="text-danger" />
          </Button>
          <AppModal
            isOpen={isOpen}
            onClose={onClose}
            header="Please confirm this action"
            body={
              <div>
                <p>Are you sure you want to delete this message? </p>
                <p>This cannot be undone</p>
              </div>
            }
            footerButtons={footerButtons}
          />
        </>
      );
  }
}
