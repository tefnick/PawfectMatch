"use client";

import PresenceDot from "@/components/PresenceDot";
import { calculateAge, transformImageUrl } from "@/lib/util";
import { Button, Card, Divider, Image } from "@nextui-org/react";
import { Dog } from "@prisma/client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  dog: Dog;
  navLinks: { name: string; href: string }[];
};

export default function DogSideBar({ dog, navLinks }: Props) {
  const pathname = usePathname();

  return (
    <Card as="aside" className="min-w-0 gap-3 p-3 lg:gap-4 lg:p-4">
      <div className="flex min-w-0 items-center gap-3 lg:flex-col lg:text-center">
        <Image
          width={200}
          src={transformImageUrl(dog.image) || "/images/user.png"}
          alt={dog.name}
          classNames={{
            wrapper: "size-16 shrink-0 overflow-hidden rounded-full lg:size-44",
            img: "size-full rounded-full object-cover",
          }}
        />
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <div className="flex items-center gap-2 font-semibold lg:justify-center lg:text-2xl">
            <span>{dog.name}, {calculateAge(dog.dateOfBirth)}</span>
            <span className="relative shrink-0"><PresenceDot dog={dog} /></span>
          </div>
          <div className="text-sm lg:text-lg">{dog.breed}</div>
          <div className="text-sm text-neutral-500">{dog.city}, {dog.country}</div>
        </div>
      </div>
      <Divider />
      <nav aria-label="Dog profile" className="flex flex-wrap gap-1 lg:flex-col">
        {navLinks.map((link) => (
          <Link
            href={link.href}
            key={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className="flex min-h-11 flex-1 items-center justify-center rounded-lg px-2 text-center text-sm font-medium hover:bg-default-100 aria-[current=page]:bg-secondary-100 aria-[current=page]:font-semibold lg:justify-start lg:px-3 lg:text-base"
          >
            {link.name}
          </Link>
        ))}
        <Button as={Link} href="/dogs" className="min-h-11 min-w-0 px-3 lg:mt-2" color="secondary" variant="bordered">
          Go back
        </Button>
      </nav>
    </Card>
  );
}
