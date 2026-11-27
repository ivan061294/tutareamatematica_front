import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Course } from '../models/course.model';

interface ApiList<T> { items: T[]; count: number; }

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private base = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  getAll(params?: { category?: string; featured?: boolean }) {
    let p = new HttpParams();
    if (params?.category) p = p.set('category', params.category);
    if (params?.featured) p = p.set('featured', 'true');
    return this.http.get<ApiList<Course>>(this.base, { params: p });
  }

  getBySlug(slug: string) {
    return this.http.get<Course>(`${this.base}/slug/${slug}`);
  }

  getById(id: string) {
    return this.http.get<Course>(`${this.base}/${id}`);
  }

  getStats() {
    return this.http.get<{ totalCourses: number; totalStudents: number; totalExercises: number }>(`${this.base}/stats`);
  }
}
