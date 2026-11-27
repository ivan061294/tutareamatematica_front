export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'admin' | 'instructor';
  avatarUrl?: string;
  enrolledCourses: string[];
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  tokenType: string;
}
