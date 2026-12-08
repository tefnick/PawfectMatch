"use client";

import { Button } from "@nextui-org/react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

type Props = {
  hasLiked: boolean;
  loading: boolean;
  toggleLike: () => void;
};

export default function LikeButton({ hasLiked, loading, toggleLike }: Props) {
  return (
    <Button
      isIconOnly
      isLoading={loading}
      onPress={toggleLike}
      aria-label="Like dog"
      aria-pressed={hasLiked}
      className="size-11 min-w-11 bg-white/95"
      radius="full"
    >
      {hasLiked ? (
        <AiFillHeart aria-hidden="true" className="size-6 text-rose-600" />
      ) : (
        <AiOutlineHeart aria-hidden="true" className="size-6 text-gray-700" />
      )}
    </Button>
  );
}
