import { Card, CardBody, CardHeader, CardProps } from "@nextui-org/react";
import React from "react";

export default function EmptyState({
  customText,
  customBodyText,
}: {
  customText: string;
  customBodyText?: string;
}) {
  return (
    <div className="flex justify-center items-center mt-8 sm:mt-12">
      <Card className="shadow-lg">
        <CardHeader className="justify-center px-4 text-center text-xl text-secondary sm:text-2xl">
          {customText}
        </CardHeader>
        {customBodyText && (
          <CardBody className="text-center mb-2">{customBodyText}</CardBody>
        )}
      </Card>
    </div>
  );
}
