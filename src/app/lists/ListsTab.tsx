"use client";

import { Tabs, Tab, Spinner } from "@nextui-org/react";
import { Dog } from "@prisma/client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Key, useTransition } from "react";
import DogCard from "../dogs/DogCard";

type Props = {
  dogs: Dog[];
  likeIds: string[];
};

export default function ListsTab({ dogs, likeIds }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [isPending, startTransition] = useTransition();

  const tabs = [
    { id: "source", label: "Dogs I have Liked" },
    { id: "target", label: "Dogs that Like Me" },
    { id: "mutual", label: "Mutual Likes" },
  ];

  // updates url search params when tab is changed
  function handleTabChange(key: Key): void {
    startTransition(() => {
      const params = new URLSearchParams(searchParams);
      params.set("type", key.toString());
      router.replace(`${pathname}?${params.toString()}`);
    });
  }

  return (
    <div className="mt-5 min-w-0 sm:mt-10">
      <Tabs
        aria-label="Like tabs"
        items={tabs}
        color="secondary"
        defaultSelectedKey={searchParams.get("type") || "source"}
        classNames={{
          base: "max-w-full",
          tabList: "grid w-full grid-cols-3 gap-1 sm:w-auto sm:gap-2",
          tab: "h-full min-h-11 px-1 sm:px-3",
          tabContent: "whitespace-normal text-center text-xs leading-snug sm:text-sm",
          panel: "px-0",
        }}
        onSelectionChange={handleTabChange}
      >
        {(item) => (
          <Tab key={item.id} title={item.label}>
            <>
              {isPending ? (
                <Spinner color="secondary" className="mt-4" aria-label="Loading dogs" />
              ) : dogs.length > 0 ? (
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-6 sm:mt-6">
                  {dogs.map((dog) => (
                    <DogCard key={dog.id} dog={dog} likeIds={likeIds} />
                  ))}
                </div>
              ) : (
                <div>No dogs for this filter</div>
              )}
            </>
          </Tab>
        )}
      </Tabs>
    </div>
  );
}
