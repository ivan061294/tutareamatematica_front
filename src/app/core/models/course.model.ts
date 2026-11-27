export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  originalPrice: number;
  currency: string;
  thumbnailUrl: string;
  previewVideoUrl?: string;
  instructorName: string;
  instructorAvatarUrl?: string;
  topics: string[];
  requirements: string[];
  whatYouLearn: string[];
  totalLessons: number;
  totalExercises: number;
  totalVideos: number;
  totalHours: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  isFeatured: boolean;
  slug: string;
}

export interface Exercise {
  id: string;
  courseId: string;
  title: string;
  problem: string;
  type: 'multiple_choice' | 'open_ended' | 'true_false' | 'fill_blank';
  difficulty: 'easy' | 'medium' | 'hard';
  options?: { id: string; text: string }[];
  hints?: string[];
  imageUrl?: string;
  topic: string;
  points: number;
  attemptCount: number;
  successRate: number;
}

export interface Video {
  id: string;
  courseId: string;
  title: string;
  description: string;
  youtubeUrl?: string;
  thumbnailUrl?: string;
  duration: number;
  order: number;
  isFree: boolean;
}
