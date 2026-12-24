import "server-only";
import { unstable_cache } from "next/cache";
import { connectMongoDB } from "@/lib/mongodb";
import { GalleryImage, type IGalleryImage } from "@/models/GalleryImage";
import type { GalleryImageRecord } from "@/types/gallery";
import { PUBLIC_HOMEPAGE_TAG } from "@/lib/public-cache";

type GallerySource = Pick<IGalleryImage, "imageUrl" | "cloudinaryPublicId" | "altTag" | "isPublic" | "uploadDate"> & { _id: unknown };

export function toGalleryRecord(image: GallerySource): GalleryImageRecord {
  return {
    id: String(image._id), imageUrl: image.imageUrl, cloudinaryPublicId: image.cloudinaryPublicId,
    altTag: image.altTag, isPublic: image.isPublic, uploadDate: image.uploadDate.toISOString(),
  };
}

const getCachedPublicGalleryImages = unstable_cache(async (): Promise<GalleryImageRecord[]> => {
  await connectMongoDB();
  const images = await GalleryImage.find({ isPublic: true }).sort({ uploadDate: -1, _id: -1 }).lean<GallerySource[]>();
  return images.map(toGalleryRecord);
}, ["public-gallery-images"], { revalidate: 300, tags: [PUBLIC_HOMEPAGE_TAG] });

export function getPublicGalleryImages(): Promise<GalleryImageRecord[]> {
  return getCachedPublicGalleryImages();
}
