"use client";

import React from "react";
import { Photo } from "@prisma/client";
import { CldImage } from "next-cloudinary";
import { Button, Image, useDisclosure } from "@nextui-org/react";
import clsx from "clsx";
import { useRole } from "@/app/hooks/useRole";
import { ImCheckmark, ImCross } from "react-icons/im";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { approvePhoto, rejectPhoto } from "@/app/actions/adminActions";
import AppModal from "@/components/AppModal";

type Props = {
  photo: Photo | null;
};

export default function DogImage({ photo }: Props) {
  const role = useRole();
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();

  if (!photo) return null;

  const approve = async (photoId: string) => {
    try {
      await approvePhoto(photoId);
      router.refresh();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const reject = async (photo: Photo) => {
    try {
      await rejectPhoto(photo);
      router.refresh();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={onOpen}
        aria-label="View photo"
        className="relative block w-full overflow-hidden rounded-xl"
      >
        {photo.publicId ? (
          <CldImage
            alt=""
            src={photo.publicId}
            width={300}
            height={300}
            crop="fill"
            gravity="faces"
            className={clsx("aspect-square w-full object-cover", {
              "opacity-40": !photo.isApproved && role !== "ADMIN",
            })}
          />
        ) : (
          <Image
            width={220}
            src={photo.url || "/images/user.png"}
            alt=""
            classNames={{
              wrapper: "w-full !max-w-none",
              img: "aspect-square w-full object-cover",
            }}
          />
        )}
        {!photo.isApproved && role !== "ADMIN" && (
          <span className="absolute inset-x-0 bottom-0 z-10 bg-slate-200 p-1 text-center text-xs font-semibold text-danger sm:text-sm">
            Awaiting approval
          </span>
        )}
      </button>
      {role === "ADMIN" && (
        <div className="flex flex-row gap-2 mt-2">
          <Button
            onPress={() => approve(photo.id)}
            aria-label="Approve photo"
            className="min-h-11 min-w-0 px-1"
            color="success"
            variant="bordered"
            fullWidth
          >
            <ImCheckmark size={20} />
          </Button>
          <Button
            onPress={() => reject(photo)}
            aria-label="Reject photo"
            className="min-h-11 min-w-0 px-1"
            color="danger"
            variant="bordered"
            fullWidth
          >
            <ImCross size={20} />
          </Button>
        </div>
      )}
      <AppModal
        imageModal={true}
        isOpen={isOpen}
        onClose={onClose}
        body={
          <>
            {photo?.publicId ? (
              <CldImage
                alt="Image of member"
                src={photo.publicId}
                width={300}
                height={300}
                crop="fill"
                gravity="faces"
                className={clsx("mx-auto max-h-[75dvh] w-full object-contain", {
                  "opacity-40": !photo.isApproved && role !== "ADMIN",
                })}
                priority
              />
            ) : (
              <Image
                width={750}
                src={photo?.url || "/images/user.png"}
                alt="Image of user"
                className="max-h-[75dvh] w-full object-contain"
              />
            )}
          </>
        }
      />
    </div>
  );
}
