import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CoursesService } from '../../core/services/courses.service';
import { PaymentsService } from '../../core/services/payments.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-page">
      <div class="dashboard-header">
        <div class="container">
          <div class="dh-content">
            <div class="user-avatar">
              <img [src]="avatarUrl()" [alt]="auth.user()?.firstName">
            </div>
            <div>
              <h1>¡Hola, {{ auth.user()?.firstName }}! 👋</h1>
              <p>Continúa tu camino matemático. Llevas <strong>{{ streak() }} días</strong> de racha.</p>
            </div>
            <div class="dh-quick-stats">
              <div class="qs-item">
                <strong>{{ enrolledCount() }}</strong>
                <span>Cursos</span>
              </div>
              <div class="qs-item">
                <strong>{{ completedExercises() }}</strong>
                <span>Ejercicios</span>
              </div>
              <div class="qs-item">
                <strong>{{ streak() }}</strong>
                <span>Días racha</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container dashboard-body">
        <div class="dashboard-grid">
          <!-- My Courses -->
          <section class="dash-section">
            <div class="dash-section-header">
              <h2>Mis Cursos</h2>
              <a routerLink="/cursos">+ Agregar curso</a>
            </div>

            @if (enrolledCourses().length) {
              <div class="enrolled-courses">
                @for (course of enrolledCourses(); track course.id) {
                  <div class="enrolled-card">
                    <div class="ec-thumb">
                      <i class="fas fa-calculator"></i>
                    </div>
                    <div class="ec-info">
                      <h3>{{ course.title }}</h3>
                      <div class="ec-progress">
                        <div class="ec-bar">
                          <div class="ec-fill" [style.width.%]="course.progress"></div>
                        </div>
                        <span>{{ course.progress }}%</span>
                      </div>
                    </div>
                    <a [routerLink]="['/cursos', course.slug]" class="btn-continue">
                      Continuar →
                    </a>
                  </div>
                }
              </div>
            } @else {
              <div class="empty-courses">
                <i class="fas fa-book-open"></i>
                <h3>Aún no tienes cursos</h3>
                <p>Explora nuestro catálogo y empieza a aprender hoy</p>
                <a routerLink="/cursos" class="btn-primary">Ver Cursos</a>
              </div>
            }
          </section>

          <!-- Activity -->
          <aside class="dash-sidebar">
            <div class="dash-widget">
              <h3>Actividad reciente</h3>
              <div class="activity-list">
                @for (a of activity(); track a.text) {
                  <div class="activity-item">
                    <div class="act-icon" [class]="a.type">
                      <i [class]="a.icon"></i>
                    </div>
                    <div>
                      <span>{{ a.text }}</span>
                      <small>{{ a.time }}</small>
                    </div>
                  </div>
                }
              </div>
            </div>

            <div class="dash-widget">
              <h3>Tu progreso</h3>
              <div class="progress-ring-wrapper">
                <div class="progress-circle">
                  <span class="pct">{{ overallProgress() }}%</span>
                  <span class="pct-label">Completado</span>
                </div>
              </div>
              <div class="progress-details">
                <div class="pd-item">
                  <span>Ejercicios hoy</span>
                  <strong>{{ todayExercises() }}/10</strong>
                </div>
                <div class="pd-item">
                  <span>Videos vistos</span>
                  <strong>{{ videosWatched() }}</strong>
                </div>
                <div class="pd-item">
                  <span>Puntos totales</span>
                  <strong>{{ totalPoints() }}</strong>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page { min-height: 100vh; }
    .dashboard-header { padding: 5.5rem 0 2.5rem; background: radial-gradient(ellipse at top, rgba(99,102,241,0.1) 0%, transparent 60%); border-bottom: 1px solid rgba(255,255,255,0.06); }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; }
    .dh-content { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
    .user-avatar img { width: 64px; height: 64px; border-radius: 50%; border: 3px solid rgba(99,102,241,0.4); }
    .dh-content h1 { font-size: 1.75rem; font-weight: 800; color: white; margin: 0 0 0.25rem; }
    .dh-content > div:nth-child(2) p { color: rgba(255,255,255,0.6); font-size: 0.9rem; margin: 0; }
    .dh-content strong { color: #a5b4fc; }
    .dh-quick-stats { display: flex; gap: 2rem; margin-left: auto; }
    .qs-item { text-align: center; }
    .qs-item strong { display: block; font-size: 1.75rem; font-weight: 900; color: white; }
    .qs-item span { font-size: 0.8rem; color: rgba(255,255,255,0.5); }

    .dashboard-body { padding: 2.5rem 1.5rem 5rem; }
    .dashboard-grid { display: grid; grid-template-columns: 1fr 320px; gap: 2rem; }
    .dash-section h2, .dash-sidebar h3 { color: white; font-weight: 700; margin: 0; }
    .dash-section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .dash-section-header a { color: #a5b4fc; text-decoration: none; font-size: 0.875rem; font-weight: 600; }

    .enrolled-courses { display: flex; flex-direction: column; gap: 1rem; }
    .enrolled-card { display: flex; align-items: center; gap: 1rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 1rem 1.25rem; }
    .ec-thumb { width: 50px; height: 50px; background: linear-gradient(135deg, rgba(99,102,241,0.4), rgba(139,92,246,0.3)); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; color: rgba(255,255,255,0.5); flex-shrink: 0; }
    .ec-info { flex: 1; }
    .ec-info h3 { color: white; font-size: 0.9rem; font-weight: 600; margin: 0 0 0.5rem; }
    .ec-progress { display: flex; align-items: center; gap: 0.75rem; }
    .ec-bar { flex: 1; height: 6px; background: rgba(255,255,255,0.06); border-radius: 3px; overflow: hidden; }
    .ec-fill { height: 100%; background: linear-gradient(90deg, #6366f1, #8b5cf6); border-radius: 3px; }
    .ec-progress span { font-size: 0.8rem; color: #a5b4fc; font-weight: 600; white-space: nowrap; }
    .btn-continue { background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.25); color: #a5b4fc; text-decoration: none; padding: 0.5rem 0.875rem; border-radius: 8px; font-size: 0.8rem; font-weight: 600; white-space: nowrap; transition: all 0.2s; }
    .btn-continue:hover { background: rgba(99,102,241,0.25); }

    .empty-courses { text-align: center; padding: 3rem; display: flex; flex-direction: column; align-items: center; gap: 0.75rem; }
    .empty-courses i { font-size: 3rem; color: rgba(255,255,255,0.2); }
    .empty-courses h3 { color: white; font-size: 1.1rem; margin: 0; }
    .empty-courses p { color: rgba(255,255,255,0.5); font-size: 0.875rem; margin: 0; }
    .btn-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 10px; font-weight: 700; transition: all 0.2s; }

    .dash-sidebar { display: flex; flex-direction: column; gap: 1.5rem; }
    .dash-widget { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 1.25rem; }
    .dash-widget h3 { margin-bottom: 1rem; font-size: 0.95rem; }

    .activity-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .activity-item { display: flex; gap: 0.75rem; align-items: flex-start; }
    .act-icon { width: 34px; height: 34px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 0.875rem; flex-shrink: 0; }
    .act-icon.exercise { background: rgba(99,102,241,0.15); color: #a5b4fc; }
    .act-icon.video { background: rgba(239,68,68,0.15); color: #fca5a5; }
    .act-icon.achievement { background: rgba(245,158,11,0.15); color: #fcd34d; }
    .activity-item span { display: block; color: rgba(255,255,255,0.8); font-size: 0.8rem; }
    .activity-item small { color: rgba(255,255,255,0.4); font-size: 0.75rem; }

    .progress-ring-wrapper { display: flex; justify-content: center; margin: 1rem 0; }
    .progress-circle { width: 100px; height: 100px; border-radius: 50%; background: conic-gradient(#6366f1 0% 72%, rgba(255,255,255,0.06) 72% 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .pct { font-size: 1.25rem; font-weight: 800; color: white; }
    .pct-label { font-size: 0.65rem; color: rgba(255,255,255,0.5); }
    .progress-details { display: flex; flex-direction: column; gap: 0.6rem; }
    .pd-item { display: flex; justify-content: space-between; align-items: center; }
    .pd-item span { color: rgba(255,255,255,0.6); font-size: 0.8rem; }
    .pd-item strong { color: white; font-size: 0.875rem; }

    @media (max-width: 900px) {
      .dashboard-grid { grid-template-columns: 1fr; }
      .dh-quick-stats { margin-left: 0; }
    }
  `],
})
export class DashboardComponent implements OnInit {
  enrolledCourses = signal<any[]>([]);
  enrolledCount = signal(0);
  completedExercises = signal(0);
  streak = signal(7);
  overallProgress = signal(72);
  todayExercises = signal(6);
  videosWatched = signal(24);
  totalPoints = signal(1840);

  activity = signal([
    { type: 'exercise', icon: 'fas fa-pencil-alt', text: 'Completaste 5 ejercicios de Álgebra', time: 'Hace 2h' },
    { type: 'video', icon: 'fas fa-play', text: 'Viste: Derivadas parciales', time: 'Hace 4h' },
    { type: 'achievement', icon: 'fas fa-trophy', text: 'Logro desbloqueado: Racha 7 días', time: 'Ayer' },
    { type: 'exercise', icon: 'fas fa-pencil-alt', text: 'Examen de Geometría: 90%', time: 'Ayer' },
  ]);

  constructor(public auth: AuthService, private coursesService: CoursesService) {}

  ngOnInit() {
    const enrolled = this.auth.user()?.enrolledCourses || [];
    this.enrolledCount.set(enrolled.length);

    if (enrolled.length) {
      enrolled.forEach(id => {
        this.coursesService.getById(id).subscribe({
          next: course => {
            this.enrolledCourses.update(prev => [...prev, { ...course, progress: Math.floor(Math.random() * 80) + 10 }]);
          },
        });
      });
    }
  }

  avatarUrl() {
    const u = this.auth.user();
    return `https://ui-avatars.com/api/?name=${u?.firstName}+${u?.lastName}&background=6366f1&color=fff`;
  }
}
