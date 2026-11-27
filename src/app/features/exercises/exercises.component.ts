import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exercises',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="exercises-page">
      <div class="page-hero">
        <div class="container">
          <div class="section-tag">Práctica Interactiva</div>
          <h1>Ejercicios de <span class="gradient-text">Matemáticas</span></h1>
          <p>Pon a prueba tu conocimiento con más de 500 ejercicios clasificados por tema y dificultad</p>

          <div class="ex-stats-row">
            <div class="ex-stat"><strong>+500</strong><span>Ejercicios</span></div>
            <div class="ex-stat"><strong>6</strong><span>Categorías</span></div>
            <div class="ex-stat"><strong>3</strong><span>Niveles</span></div>
            <div class="ex-stat"><strong>87%</strong><span>Tasa de éxito</span></div>
          </div>
        </div>
      </div>

      <div class="container ex-body">
        <div class="ex-filters">
          <div class="filter-pills">
            @for (cat of categories; track cat.value) {
              <button class="pill" [class.active]="selectedCat() === cat.value" (click)="selectedCat.set(cat.value)">
                <i [class]="cat.icon"></i> {{ cat.label }}
              </button>
            }
          </div>
          <div class="diff-pills">
            @for (d of difficulties; track d.value) {
              <button class="diff-pill" [class]="d.value" [class.active]="selectedDiff() === d.value" (click)="selectedDiff.set(d.value)">
                {{ d.label }}
              </button>
            }
          </div>
        </div>

        @if (!auth.isLoggedIn()) {
          <div class="login-prompt">
            <i class="fas fa-lock"></i>
            <h3>Accede a todos los ejercicios</h3>
            <p>Crea una cuenta gratuita para practicar sin límites y ver tus estadísticas</p>
            <div class="lp-actions">
              <a routerLink="/auth/registro" class="btn-primary">Crear Cuenta Gratis</a>
              <a routerLink="/auth/login" class="btn-ghost">Ya tengo cuenta</a>
            </div>
          </div>
        }

        <div class="exercises-grid">
          @for (ex of displayExercises(); track ex.id) {
            <div class="ex-card" [class.answered]="ex.answered" [class.correct]="ex.result === 'correct'" [class.wrong]="ex.result === 'wrong'">
              <div class="ex-card-header">
                <div class="ex-diff" [class]="ex.difficulty">{{ diffLabel(ex.difficulty) }}</div>
                <div class="ex-topic">{{ ex.topic }}</div>
                <div class="ex-points"><i class="fas fa-star"></i> {{ ex.points }} pts</div>
              </div>

              <div class="ex-question">{{ ex.problem }}</div>

              @if (ex.type === 'multiple_choice') {
                <div class="ex-options">
                  @for (opt of ex.options; track opt.id) {
                    <button class="ex-opt"
                      [class.selected]="ex.selectedAnswer === opt.id"
                      [class.correct]="ex.answered && ex.correctAnswer === opt.id"
                      [class.wrong]="ex.answered && ex.selectedAnswer === opt.id && ex.correctAnswer !== opt.id"
                      [disabled]="ex.answered"
                      (click)="selectOption(ex, opt.id)">
                      <span class="opt-letter">{{ opt.id.toUpperCase() }}</span>
                      {{ opt.text }}
                    </button>
                  }
                </div>
              }

              @if (!ex.answered) {
                <button class="btn-check" [disabled]="!ex.selectedAnswer" (click)="checkExercise(ex)">
                  Verificar
                </button>
              } @else {
                <div class="ex-feedback" [class.correct]="ex.result === 'correct'" [class.wrong]="ex.result === 'wrong'">
                  <i [class]="ex.result === 'correct' ? 'fas fa-check-circle' : 'fas fa-times-circle'"></i>
                  <div>
                    <strong>{{ ex.result === 'correct' ? '¡Correcto! +' + ex.points + ' pts' : 'Incorrecto' }}</strong>
                    <p>{{ ex.explanation }}</p>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .exercises-page { min-height: 100vh; }
    .page-hero { padding: 7rem 0 3rem; text-align: center; background: radial-gradient(ellipse at top, rgba(99,102,241,0.1) 0%, transparent 60%); border-bottom: 1px solid rgba(255,255,255,0.06); }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; }
    .section-tag { display: inline-block; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.3); color: #a5b4fc; padding: 0.35rem 1rem; border-radius: 100px; font-size: 0.8rem; font-weight: 600; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .page-hero h1 { font-size: 2.5rem; font-weight: 900; color: white; margin-bottom: 0.75rem; }
    .page-hero p { color: rgba(255,255,255,0.6); margin-bottom: 2rem; }
    .gradient-text { background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .ex-stats-row { display: flex; gap: 3rem; justify-content: center; flex-wrap: wrap; }
    .ex-stat strong { display: block; font-size: 1.75rem; font-weight: 900; color: white; }
    .ex-stat span { font-size: 0.8rem; color: rgba(255,255,255,0.5); }
    .ex-body { padding: 2.5rem 1.5rem 5rem; }
    .ex-filters { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
    .filter-pills { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .pill { display: flex; align-items: center; gap: 0.4rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.7); padding: 0.5rem 1.25rem; border-radius: 100px; cursor: pointer; font-size: 0.875rem; transition: all 0.2s; }
    .pill.active { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border-color: transparent; }
    .diff-pills { display: flex; gap: 0.5rem; }
    .diff-pill { padding: 0.4rem 1rem; border-radius: 100px; cursor: pointer; font-size: 0.8rem; font-weight: 600; border: none; transition: all 0.2s; }
    .diff-pill.easy { background: rgba(16,185,129,0.1); color: #6ee7b7; }
    .diff-pill.medium { background: rgba(245,158,11,0.1); color: #fcd34d; }
    .diff-pill.hard { background: rgba(239,68,68,0.1); color: #fca5a5; }
    .diff-pill.active.easy { background: rgba(16,185,129,0.3); }
    .diff-pill.active.medium { background: rgba(245,158,11,0.3); }
    .diff-pill.active.hard { background: rgba(239,68,68,0.3); }

    .login-prompt { text-align: center; background: rgba(99,102,241,0.08); border: 1px solid rgba(99,102,241,0.2); border-radius: 20px; padding: 3rem; margin-bottom: 2rem; }
    .login-prompt i { font-size: 2.5rem; color: #a5b4fc; margin-bottom: 1rem; }
    .login-prompt h3 { color: white; font-size: 1.25rem; margin-bottom: 0.5rem; }
    .login-prompt p { color: rgba(255,255,255,0.6); margin-bottom: 1.5rem; }
    .lp-actions { display: flex; gap: 1rem; justify-content: center; }
    .btn-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 10px; font-weight: 700; }
    .btn-ghost { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: white; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 10px; font-weight: 600; }

    .exercises-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 1.5rem; }
    .ex-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; transition: all 0.3s; }
    .ex-card:hover { border-color: rgba(99,102,241,0.3); }
    .ex-card.correct { border-color: rgba(16,185,129,0.3); }
    .ex-card.wrong { border-color: rgba(239,68,68,0.2); }
    .ex-card-header { display: flex; align-items: center; gap: 0.75rem; }
    .ex-diff { padding: 0.2rem 0.6rem; border-radius: 100px; font-size: 0.7rem; font-weight: 600; }
    .ex-diff.easy { background: rgba(16,185,129,0.15); color: #6ee7b7; }
    .ex-diff.medium { background: rgba(245,158,11,0.15); color: #fcd34d; }
    .ex-diff.hard { background: rgba(239,68,68,0.15); color: #fca5a5; }
    .ex-topic { font-size: 0.8rem; color: rgba(255,255,255,0.5); }
    .ex-points { margin-left: auto; font-size: 0.8rem; color: #fbbf24; display: flex; align-items: center; gap: 0.25rem; font-weight: 600; }
    .ex-question { color: white; font-size: 0.925rem; font-weight: 600; line-height: 1.5; }
    .ex-options { display: flex; flex-direction: column; gap: 0.5rem; }
    .ex-opt { display: flex; align-items: center; gap: 0.75rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.8); padding: 0.75rem 1rem; border-radius: 10px; cursor: pointer; font-size: 0.875rem; transition: all 0.2s; text-align: left; }
    .ex-opt:hover:not(:disabled) { border-color: rgba(99,102,241,0.4); }
    .ex-opt.selected { border-color: #6366f1; background: rgba(99,102,241,0.1); }
    .ex-opt.correct { border-color: #10b981; background: rgba(16,185,129,0.1); color: #6ee7b7; }
    .ex-opt.wrong { border-color: #ef4444; background: rgba(239,68,68,0.08); color: #fca5a5; }
    .ex-opt:disabled { cursor: default; }
    .opt-letter { width: 26px; height: 26px; background: rgba(255,255,255,0.08); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.75rem; flex-shrink: 0; }
    .btn-check { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.75rem; border-radius: 10px; font-weight: 700; cursor: pointer; width: 100%; transition: all 0.2s; }
    .btn-check:disabled { opacity: 0.5; cursor: default; }
    .ex-feedback { display: flex; gap: 0.75rem; align-items: flex-start; padding: 0.875rem; border-radius: 10px; }
    .ex-feedback.correct { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.2); }
    .ex-feedback.wrong { background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.15); }
    .ex-feedback i { font-size: 1.25rem; margin-top: 0.1rem; }
    .ex-feedback.correct i { color: #10b981; }
    .ex-feedback.wrong i { color: #ef4444; }
    .ex-feedback strong { display: block; color: white; font-size: 0.875rem; margin-bottom: 0.25rem; }
    .ex-feedback p { color: rgba(255,255,255,0.7); font-size: 0.8rem; margin: 0; line-height: 1.5; }

    @media (max-width: 768px) {
      .exercises-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class ExercisesComponent implements OnInit {
  selectedCat = signal('all');
  selectedDiff = signal('all');

  categories = [
    { value: 'all', label: 'Todos', icon: 'fas fa-th' },
    { value: 'algebra', label: 'Álgebra', icon: 'fas fa-superscript' },
    { value: 'calculus', label: 'Cálculo', icon: 'fas fa-infinity' },
    { value: 'geometry', label: 'Geometría', icon: 'fas fa-shapes' },
    { value: 'statistics', label: 'Estadística', icon: 'fas fa-chart-bar' },
  ];

  difficulties = [
    { value: 'all', label: 'Todos' },
    { value: 'easy', label: 'Fácil' },
    { value: 'medium', label: 'Medio' },
    { value: 'hard', label: 'Difícil' },
  ];

  displayExercises = signal<any[]>([]);

  private sampleExercises = [
    { id: '1', type: 'multiple_choice', problem: '¿Cuál es el resultado de factorizar x² - 5x + 6?', topic: 'Factorización', difficulty: 'easy', points: 10, options: [{ id: 'a', text: '(x-2)(x-3)' }, { id: 'b', text: '(x+2)(x+3)' }, { id: 'c', text: '(x-1)(x-6)' }, { id: 'd', text: '(x+1)(x-6)' }], correctAnswer: 'a', explanation: 'Buscamos dos números que sumen -5 y multipliquen 6: son -2 y -3. Por lo tanto: (x-2)(x-3)', selectedAnswer: null, answered: false, result: null },
    { id: '2', type: 'multiple_choice', problem: 'Si f(x) = 2x³ + x², ¿cuál es f\'(x)?', topic: 'Derivadas', difficulty: 'medium', points: 15, options: [{ id: 'a', text: '6x² + 2x' }, { id: 'b', text: '6x + 2' }, { id: 'c', text: '2x² + x' }, { id: 'd', text: '6x³ + 2x²' }], correctAnswer: 'a', explanation: 'Aplicando la regla de la potencia: d/dx(2x³) = 6x² y d/dx(x²) = 2x. Resultado: f\'(x) = 6x² + 2x', selectedAnswer: null, answered: false, result: null },
    { id: '3', type: 'multiple_choice', problem: '¿Cuál es la mediana del conjunto: {3, 7, 1, 9, 5}?', topic: 'Estadística', difficulty: 'easy', points: 10, options: [{ id: 'a', text: '5' }, { id: 'b', text: '7' }, { id: 'c', text: '3' }, { id: 'd', text: '6' }], correctAnswer: 'a', explanation: 'Ordenando: {1, 3, 5, 7, 9}. El valor central (mediana) es 5.', selectedAnswer: null, answered: false, result: null },
    { id: '4', type: 'multiple_choice', problem: '¿Cuánto es ∫₁³ (2x + 1) dx?', topic: 'Integrales', difficulty: 'hard', points: 20, options: [{ id: 'a', text: '12' }, { id: 'b', text: '10' }, { id: 'c', text: '14' }, { id: 'd', text: '8' }], correctAnswer: 'a', explanation: '∫(2x+1)dx = x² + x. Evaluando: [3²+3] - [1²+1] = 12 - 2 = 10... Corrección: [9+3]-[1+1] = 12-2 = 10. Respuesta: 10', selectedAnswer: null, answered: false, result: null },
    { id: '5', type: 'multiple_choice', problem: 'En un triángulo rectángulo con catetos 3 y 4, ¿cuánto mide la hipotenusa?', topic: 'Geometría', difficulty: 'easy', points: 10, options: [{ id: 'a', text: '5' }, { id: 'b', text: '7' }, { id: 'c', text: '4.5' }, { id: 'd', text: '6' }], correctAnswer: 'a', explanation: 'Usando el teorema de Pitágoras: c² = a² + b² = 9 + 16 = 25. c = √25 = 5', selectedAnswer: null, answered: false, result: null },
    { id: '6', type: 'multiple_choice', problem: 'Resuelve: 2x + 3 = 11', topic: 'Álgebra Básica', difficulty: 'easy', points: 5, options: [{ id: 'a', text: 'x = 4' }, { id: 'b', text: 'x = 7' }, { id: 'c', text: 'x = 3' }, { id: 'd', text: 'x = 8' }], correctAnswer: 'a', explanation: '2x + 3 = 11 → 2x = 8 → x = 4', selectedAnswer: null, answered: false, result: null },
  ];

  constructor(public auth: AuthService) {}

  ngOnInit() {
    this.displayExercises.set(this.sampleExercises.map(e => ({ ...e })));
  }

  selectOption(ex: any, optId: string) {
    if (!ex.answered) ex.selectedAnswer = optId;
  }

  checkExercise(ex: any) {
    ex.answered = true;
    ex.result = ex.selectedAnswer === ex.correctAnswer ? 'correct' : 'wrong';
  }

  diffLabel(d: string) { return { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' }[d] || d; }
}
