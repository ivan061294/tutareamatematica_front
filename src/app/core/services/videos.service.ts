import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Video } from '../models/video.model';

interface ApiList<T> { items: T[]; count: number; }

@Injectable({ providedIn: 'root' })
export class VideosService {
  private base = `${environment.apiUrl}/videos`;

  constructor(private http: HttpClient) {}

  getAll(params?: { courseId?: string }) {
    let p = new HttpParams();
    if (params?.courseId) p = p.set('courseId', params.courseId);
    return this.http.get<ApiList<Video>>(this.base, { params: p });
  }

  getById(id: string) {
    return this.http.get<Video>(`${this.base}/${id}`);
  }

  incrementView(id: string) {
    return this.http.post<void>(`${this.base}/${id}/view`, {});
  }
}
