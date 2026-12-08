import { CardHeader, CardBody, Divider } from "@nextui-org/react";
import { getAuthUserId } from "@/app/actions/authActions";
import { getDogByUserId, getDogPhotosByUserId } from "@/app/actions/dogActions";
import DogPhotoUpload from "./DogPhotoUpload";
import DogPhotos from "@/components/DogPhotos";

export default async function EditPhotosPage() {
  const userId = (await getAuthUserId()) as string;
  const dog = await getDogByUserId(userId);
  const photos = await getDogPhotosByUserId(userId);
  return (
    <>
      <CardHeader className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xl font-semibold text-secondary sm:text-2xl">
          Edit Profile
        </div>
        <DogPhotoUpload />
      </CardHeader>
      <Divider />
      <CardBody>
        <DogPhotos photos={photos} editing={true} mainImageUrl={dog?.image} />
      </CardBody>
    </>
  );
}
