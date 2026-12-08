import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@nextui-org/modal";
import { ReactNode } from "react";
import { Button, ButtonProps } from "@nextui-org/react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  header?: string;
  body: ReactNode;
  footerButtons?: ButtonProps[];
  imageModal?: boolean;
};
export default function AppModal({
  isOpen,
  onClose,
  header,
  body,
  footerButtons,
  imageModal,
}: Props) {
  const handleClose = () => {
    setTimeout(() => onClose(), 10);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      placement="center"
      scrollBehavior="inside"
      aria-label={imageModal ? "Photo preview" : undefined}
      classNames={{
        base: imageModal ? "border-2 border-white" : undefined,
        body: imageModal ? "p-0" : undefined,
      }}
      motionProps={{
        variants: {
          enter: { y: 0, opacity: 100, transition: { duration: 0.3 } },
          exit: { y: 100, opacity: 0, transition: { duration: 0.3 } },
        },
      }}
    >
      <ModalContent>
        {!imageModal && (
          <ModalHeader>{header}</ModalHeader>
        )}
        <ModalBody>{body}</ModalBody>
        {!imageModal && (
          <ModalFooter>
            {footerButtons &&
              footerButtons.map((props: ButtonProps, index) => (
                <Button {...props} key={index}>
                  {props.children}
                </Button>
              ))}
          </ModalFooter>
        )}
      </ModalContent>
    </Modal>
  );
}
