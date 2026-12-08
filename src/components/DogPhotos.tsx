"use client";

import React, { useState } from "react";
import DogImage from "./DogImage";
import StarButton from "./StarButton";
import DeleteButton from "./DeleteButton";
import { Photo } from "@prisma/client";
import { useRouter } from "next/navigation";
import { deleteImage, setMainImage } from "@/app/actions/userActions";
import { toast } from "react-toastify";
import EmptyState from "@/components/EmptyState";

type Props = {
  photos: Photo[] | null;
  editing?: boolean;
  mainImageUrl?: string | null;
};

export default function DogPhotos({ photos, editing, mainImageUrl }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState({
    type: "",
    isLoading: false,
    id: "",
  });

  async function onSetMain(photo: Photo) {
    if (photo.url === mainImageUrl) return null;
    setLoading({ isLoading: true, id: photo.id, type: "main" });
    try {
      await setMainImage(photo);
      router.refresh();
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong!");
      }
    } finally {
      setLoading({ isLoading: false, id: "", type: "" });
    }

    router.refresh(); // refresh UI
    setLoading({ isLoading: false, id: "", type: "" });
  }

  const onDelete = async (photo: Photo) => {
    if (photo.url === mainImageUrl) return null;
    setLoading({ isLoading: true, id: photo.id, type: "delete" });
    await deleteImage(photo);
    router.refresh(); // refresh UI
    setLoading({ isLoading: false, id: "", type: "" });
  };

  return (
    <>
      {photos?.length === 0 && (
        <EmptyState
          customText="There are no more photos to review"
          customBodyText="Good Job! How about a nap?"
        />
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {photos &&
          photos.map((photo) => (
            <div key={photo.id} className="relative">
              <DogImage photo={photo} />
              {editing && (
                <>
                  <button
                    type="button"
                    onClick={() => onSetMain(photo)}
                    aria-label="Set as profile photo"
                    aria-pressed={photo.url === mainImageUrl}
                    disabled={loading.isLoading}
                    className="absolute left-1 top-1 z-20 grid size-11 place-items-center rounded-lg bg-white/90 hover:bg-white"
                  >
                    <StarButton
                      selected={photo.url === mainImageUrl}
                      loading={
                        loading.isLoading &&
                        loading.type === "main" &&
                        loading.id === photo.id
                      }
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(photo)}
                    aria-label="Delete photo"
                    disabled={photo.url === mainImageUrl || loading.isLoading}
                    className="absolute right-1 top-1 z-20 grid size-11 place-items-center rounded-lg bg-white/90 hover:bg-white disabled:opacity-50"
                  >
                    <DeleteButton
                      loading={
                        loading.isLoading &&
                        loading.type === "delete" &&
                        loading.id === photo.id
                      }
                    />
                  </button>
                </>
              )}
            </div>
          ))}
      </div>
    </>
  );
}
