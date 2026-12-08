"use client";

import { useState } from "react";
import { Dog } from "@prisma/client";
import { Card, Image } from "@nextui-org/react";
import Link from "next/link";
import { calculateAge, transformImageUrl } from "@/lib/util";
import LikeButton from "@/components/LikeButton";
import PresenceDot from "@/components/PresenceDot";
import { toggleLikeDog } from "@/app/actions/likeActions";

type Props = {
  dog: Dog;
  likeIds: string[];
};

export default function DogCard({ dog, likeIds }: Props) {
  const [hasLiked, setHasLiked] = useState(likeIds.includes(dog.userId));
  const [loading, setLoading] = useState(false);

  async function toggleLike() {
    setLoading(true);
    try {
      await toggleLikeDog(dog.userId, hasLiked);
      setHasLiked(!hasLiked);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="relative min-w-0" fullWidth>
      <Link
        href={`/dogs/${dog.userId}`}
        className="block h-full rounded-xl focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-focus"
      >
        <Image
          isZoomed
          alt=""
          width={300}
          src={transformImageUrl(dog.image) || "/images/user.png"}
          classNames={{
            wrapper: "w-full !max-w-none",
            img: "aspect-square w-full rounded-b-none object-cover",
            zoomedWrapper: "rounded-b-none",
          }}
        />
        <div className="flex flex-col p-2.5 text-sm [overflow-wrap:anywhere] sm:p-3">
          <span className="font-semibold">
            {dog.name}, {calculateAge(dog.dateOfBirth) || "Unknown Age"}
          </span>
          <span>{dog.breed}</span>
          <span className="text-default-600">{dog.city}</span>
        </div>
      </Link>
      <div className="absolute left-2 top-2 z-20">
        <PresenceDot dog={dog} />
      </div>
      <div className="absolute right-1 top-1 z-20">
        <LikeButton loading={loading} toggleLike={toggleLike} hasLiked={hasLiked} />
      </div>
    </Card>
  );
}
