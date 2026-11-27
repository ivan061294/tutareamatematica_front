import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoursesService } from '../../../core/services/courses.service';
import { PaymentsService } from '../../../core/services/payments.service';
import { AuthService } from '../../../core/services/auth.service';
import { Course } from '../../../core/models/course.model';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-detail.component.html',
  styles: [`
    .loading-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; }
    .spinner { width: 50px; height: 50px; border: 3px solid rgba(255,255,255,0.1); border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .course-hero { padding-top: 80px; background: radial-gradient(ellipse at top left, rgba(99,102,241,0.12) 0%, transparent 60%); border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 3rem; }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; }
    .hero-content { display: grid; grid-template-columns: 1fr 360px; gap: 3rem; align-items: start; padding-top: 2rem; }
    .course-info { display: flex; flex-direction: column; gap: 1rem; }
    .breadcrumb { display: flex; gap: 0.5rem; font-size: 0.875rem; color: rgba(255,255,255,0.5); }
    .breadcrumb a { color: #a5b4fc; text-decoration: none; }
    .course-badges { display: flex; gap: 0.5rem; }
    .badge-level { padding: 0.25rem 0.75rem; border-radius: 100px; font-size: 0.75rem; font-weight: 600; }
    .badge-level.beginner { background: rgba(16,185,129,0.2); color: #6ee7b7; }
    .badge-level.intermediate { background: rgba(245,158,11,0.2); color: #fcd34d; }
    .badge-level.advanced { background: rgba(239,68,68,0.2); color: #fca5a5; }
    .badge-hot { background: rgba(239,68,68,0.15); color: #fca5a5; padding: 0.25rem 0.75rem; border-radius: 100px; font-size: 0.75rem; }
    .course-info h1 { font-size: 2rem; font-weight: 900; color: white; line-height: 1.2; margin: 0; }
    .course-short-desc { color: rgba(255,255,255,0.7); font-size: 1rem; line-height: 1.6; margin: 0; }
    .course-meta-row { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; font-size: 0.875rem; color: rgba(255,255,255,0.6); }
    .meta-rating { display: flex; align-items: center; gap: 0.5rem; }
    .rating-num { color: #fbbf24; font-weight: 700; }
    .stars { display: flex; gap: 2px; }
    .stars i { font-size: 0.75rem; color: rgba(255,255,255,0.15); }
    .stars i.filled { color: #fbbf24; }
    .meta-sep { color: rgba(255,255,255,0.15); }

    .purchase-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; overflow: hidden; position: sticky; top: 90px; }
    .pc-thumb-img { width: 100%; height: 200px; object-fit: cover; display: block; }
    .thumb-placeholder-big { height: 200px; background: linear-gradient(135deg, rgba(99,102,241,0.4), rgba(139,92,246,0.3)); display: flex; align-items: center; justify-content: center; font-size: 4rem; color: rgba(255,255,255,0.4); }
    .pc-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
    .pc-price { display: flex; align-items: center; gap: 0.75rem; }
    .price-main { font-size: 2rem; font-weight: 900; color: white; }
    .price-orig { color: rgba(255,255,255,0.3); text-decoration: line-through; }
    .price-discount { background: rgba(16,185,129,0.2); color: #6ee7b7; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.8rem; font-weight: 600; }
    .btn-enroll { width: 100%; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 1rem; border-radius: 12px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: all 0.2s; text-align: center; text-decoration: none; display: block; }
    .btn-enroll:hover { opacity: 0.9; }
    .btn-enroll:disabled { opacity: 0.7; cursor: default; }
    .enrolled-badge { display: flex; align-items: center; gap: 0.5rem; color: #10b981; font-weight: 600; }
    .pc-guarantee { display: flex; align-items: center; gap: 0.5rem; color: rgba(255,255,255,0.5); font-size: 0.8rem; text-align: center; justify-content: center; }
    .pc-includes h4 { color: rgba(255,255,255,0.6); font-size: 0.85rem; margin-bottom: 0.75rem; }
    .include-item { display: flex; align-items: center; gap: 0.5rem; color: rgba(255,255,255,0.75); font-size: 0.85rem; padding: 0.3rem 0; }
    .include-item i { color: #6366f1; width: 16px; }

    .course-body { display: flex; gap: 3rem; padding: 3rem 1.5rem 5rem; }
    .course-main { flex: 1; display: flex; flex-direction: column; gap: 3rem; }
    .course-section h2 { color: white; font-size: 1.4rem; font-weight: 800; margin-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem; }
    .learn-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
    .learn-item { display: flex; align-items: flex-start; gap: 0.75rem; color: rgba(255,255,255,0.8); font-size: 0.875rem; }
    .learn-item i { color: #10b981; margin-top: 0.1rem; flex-shrink: 0; }
    .course-desc { color: rgba(255,255,255,0.7); line-height: 1.8; font-size: 0.95rem; }
    .topics-list { display: flex; flex-direction: column; gap: 0.5rem; }
    .topic-item { display: flex; align-items: center; gap: 1rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 0.875rem 1rem; }
    .topic-num { width: 28px; height: 28px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; color: white; flex-shrink: 0; }
    .topic-item span { color: rgba(255,255,255,0.8); font-size: 0.875rem; }
    .req-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.6rem; }
    .req-list li { color: rgba(255,255,255,0.7); font-size: 0.875rem; padding-left: 1.25rem; position: relative; }
    .req-list li::before { content: '•'; position: absolute; left: 0; color: #6366f1; }

    @media (max-width: 900px) {
      .hero-content { grid-template-columns: 1fr; }
      .purchase-card { position: static; }
      .learn-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class CourseDetailComponent implements OnInit {
  course = signal<Course | null>(null);
  loading = signal(true);
  processing = signal(false);

  constructor(
    private route: ActivatedRoute,
    private coursesService: CoursesService,
    private paymentsService: PaymentsService,
    public auth: AuthService,
  ) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.coursesService.getBySlug(slug!).subscribe({
      next: c => { this.course.set(c); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  buyCourse() {
    if (!this.course()) return;
    this.processing.set(true);
    this.paymentsService.checkout(this.course()!.id);
  }

  discount() {
    const c = this.course()!;
    return Math.round(((c.originalPrice - c.price) / c.originalPrice) * 100);
  }

  levelLabel(l: string) {
    return ({ beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado' } as any)[l] || l;
  }

  categoryLabel(c: string) {
    return ({ algebra: 'Álgebra', calculus: 'Cálculo', geometry: 'Geometría', statistics: 'Estadística', trigonometry: 'Trigonometría', arithmetic: 'Aritmética' } as any)[c] || c;
  }
}
