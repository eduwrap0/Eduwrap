import "server-only";
import { unstable_cache } from "next/cache";
import { connectMongoDB } from "@/lib/mongodb";
import { VideoTestimonial, type IVideoTestimonial } from "@/models/VideoTestimonial";
import type { VideoTestimonialRecord } from "@/types/video-testimonial";
import { PUBLIC_HOMEPAGE_TAG } from "@/lib/public-cache";

type VideoSource = Pick<IVideoTestimonial, "studentName" | "videoUrl" | "cloudinaryPublicId" | "thumbnailUrl" | "videoAltText" | "displayOrder" | "isActive" | "uploadDate"> & { _id: unknown };

export function toVideoTestimonialRecord(video: VideoSource): VideoTestimonialRecord {
  return { id: String(video._id), studentName: video.studentName, videoUrl: video.videoUrl, cloudinaryPublicId: video.cloudinaryPublicId, thumbnailUrl: video.thumbnailUrl, videoAltText: video.videoAltText, displayOrder: video.displayOrder, isActive: video.isActive, uploadDate: video.uploadDate.toISOString() };
}

const getCachedPublicVideoTestimonials = unstable_cache(async (): Promise<VideoTestimonialRecord[]> => {
  await connectMongoDB();
  const videos = await VideoTestimonial.find({ isActive: true }).sort({ displayOrder: 1, uploadDate: -1, _id: -1 }).lean<VideoSource[]>();
  return videos.map(toVideoTestimonialRecord);
}, ["public-video-testimonials"], { revalidate: 300, tags: [PUBLIC_HOMEPAGE_TAG] });

export function getPublicVideoTestimonials(): Promise<VideoTestimonialRecord[]> {
  return getCachedPublicVideoTestimonials();
}
