export interface Video {
  id: string;
  courseId: string;
  courseName: string;
  category: string;
  title: string;
  description: string;
  youtubeId: string;
  thumbnailUrl: string;
  duration: number;
  order: number;
  isFree: boolean;
  viewCount: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}
