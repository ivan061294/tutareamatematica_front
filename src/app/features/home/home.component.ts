import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CoursesService } from '../../core/services/courses.service';
import { Course } from '../../core/models/course.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  loading = signal(true);
  courses = signal<Course[]>([]);
  filteredCourses = signal<Course[]>([]);
  activeCategory = signal('all');
  selectedAnswer = signal<string | null>(null);
  showResult = signal(false);
  correctCount = signal(0);
  totalAnswered = signal(0);
  exerciseIndex = signal(0);

  stats = signal({ students: 15420, courses: 24, exercises: 580 });

  categories = [
    { value: 'all', label: 'Todos', icon: 'fas fa-th' },
    { value: 'algebra', label: 'Álgebra', icon: 'fas fa-superscript' },
    { value: 'calculus', label: 'Cálculo', icon: 'fas fa-infinity' },
    { value: 'geometry', label: 'Geometría', icon: 'fas fa-shapes' },
    { value: 'statistics', label: 'Estadística', icon: 'fas fa-chart-bar' },
    { value: 'trigonometry', label: 'Trigonometría', icon: 'fas fa-wave-square' },
  ];

  features = [
    { icon: 'fas fa-brain', title: 'Asistente IA', desc: 'Obtén ayuda personalizada cuando te atascas' },
    { icon: 'fas fa-chart-line', title: 'Progreso en tiempo real', desc: 'Monitorea tu avance con métricas detalladas' },
    { icon: 'fas fa-video', title: 'Videos HD', desc: 'Explicaciones claras con animaciones matemáticas' },
    { icon: 'fas fa-mobile-alt', title: 'Disponible 24/7', desc: 'Aprende desde cualquier dispositivo, en cualquier momento' },
  ];

  exercises = [
    {
      question: '¿Cuál es la derivada de f(x) = 3x³ - 2x² + 5x - 1?',
      options: [
        { id: 'a', letter: 'A', text: "f'(x) = 9x² - 4x + 5" },
        { id: 'b', letter: 'B', text: "f'(x) = 3x² - 2x + 5" },
        { id: 'c', letter: 'C', text: "f'(x) = 6x² - 4x + 5" },
        { id: 'd', letter: 'D', text: "f'(x) = 9x² + 4x - 5" },
      ],
      correct: 'a',
      explanation: 'Usando la regla de la potencia: d/dx(xⁿ) = nxⁿ⁻¹. Entonces: 3·3x² - 2·2x + 5 = 9x² - 4x + 5',
    },
    {
      question: 'Simplifica: (2x³ + 6x²) ÷ 2x',
      options: [
        { id: 'a', letter: 'A', text: 'x² + 3x' },
        { id: 'b', letter: 'B', text: '2x² + 3x' },
        { id: 'c', letter: 'C', text: 'x³ + 3x' },
        { id: 'd', letter: 'D', text: '4x² + 3' },
      ],
      correct: 'a',
      explanation: 'Dividimos cada término: 2x³/2x = x² y 6x²/2x = 3x. Resultado: x² + 3x',
    },
    {
      question: '¿Cuál es el valor de ∫₀¹ x² dx?',
      options: [
        { id: 'a', letter: 'A', text: '1/3' },
        { id: 'b', letter: 'B', text: '1/2' },
        { id: 'c', letter: 'C', text: '1' },
        { id: 'd', letter: 'D', text: '2/3' },
      ],
      correct: 'a',
      explanation: '∫x² dx = x³/3. Evaluando de 0 a 1: 1³/3 - 0³/3 = 1/3',
    },
  ];

  currentExercise = signal(this.exercises[0]);

  testimonials = [
    { name: 'Carlos Mendoza', role: 'Estudiante de Ingeniería', text: 'Pasé de reprobar cálculo a ser de los mejores. Los ejercicios paso a paso son increíbles.', avatar: 'https://ui-avatars.com/api/?name=Carlos+Mendoza&background=6366f1&color=fff' },
    { name: 'María Fernández', role: 'Alumna de Bachillerato', text: 'La IA me ayuda cuando no entiendo algo. Es como tener un tutor privado a cualquier hora.', avatar: 'https://ui-avatars.com/api/?name=Maria+Fernandez&background=8b5cf6&color=fff' },
    { name: 'Juan Pérez', role: 'Universitario de Física', text: 'Los videos son claros y los ejercicios interactivos hacen que estudiar sea entretenido.', avatar: 'https://ui-avatars.com/api/?name=Juan+Perez&background=06b6d4&color=fff' },
    { name: 'Laura González', role: 'Preparatoria', text: 'Mejoré mis notas desde el primer mes. La plataforma es fácil de usar y el contenido es excelente.', avatar: 'https://ui-avatars.com/api/?name=Laura+Gonzalez&background=10b981&color=fff' },
    { name: 'Diego Ramírez', role: 'Ingeniero en formación', text: 'El mejor dinero invertido en mi carrera. Aprendí más aquí que en semestres completos.', avatar: 'https://ui-avatars.com/api/?name=Diego+Ramirez&background=f59e0b&color=fff' },
    { name: 'Ana Castillo', role: 'Docente de Secundaria', text: 'Uso MathPro para preparar mis clases. El material es de alta calidad y muy bien explicado.', avatar: 'https://ui-avatars.com/api/?name=Ana+Castillo&background=ef4444&color=fff' },
  ];

  plans = [
    {
      name: 'Básico', price: 0, period: 'mes', desc: 'Empieza tu camino matemático',
      icon: 'fas fa-seedling', featured: false, cta: 'Ver Cursos',
      features: ['5 ejercicios por día', '2 cursos de prueba', 'Videos introductorios', 'Foros de la comunidad'],
    },
    {
      name: 'Pro', price: 19, period: 'mes', desc: 'Para estudiantes serios',
      icon: 'fas fa-star', featured: true, cta: 'Empezar Pro',
      features: ['Ejercicios ilimitados', 'Todos los cursos', 'Videos HD completos', 'Asistente IA', 'Exámenes con corrección', 'Certificados digitales', 'Soporte prioritario'],
    },
    {
      name: 'Anual', price: 149, period: 'año', desc: 'El mejor valor — ahorra 34%',
      icon: 'fas fa-crown', featured: false, cta: 'Empezar Anual',
      features: ['Todo lo de Pro', 'Acceso de por vida a comprados', 'Mentoría en grupo mensual', 'Descargables exclusivos', 'Acceso anticipado a nuevos cursos'],
    },
  ];

  constructor(private coursesService: CoursesService) {}

  ngOnInit() {
    this.coursesService.getAll({ featured: true }).subscribe({
      next: res => {
        this.courses.set(res.items);
        this.filteredCourses.set(res.items.slice(0, 6));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.filteredCourses.set(this.mockCourses());
      },
    });

    this.coursesService.getStats().subscribe(s => {
      this.stats.set({ students: s.totalStudents || 15420, courses: s.totalCourses || 24, exercises: s.totalExercises || 580 });
    });
  }

  filterCourses(category: string) {
    this.activeCategory.set(category);
    const all = this.courses();
    this.filteredCourses.set(
      category === 'all' ? all.slice(0, 6) : all.filter(c => c.category === category).slice(0, 6),
    );
  }

  selectAnswer(id: string) {
    if (!this.showResult()) this.selectedAnswer.set(id);
  }

  checkAnswer() {
    if (!this.selectedAnswer()) return;
    this.showResult.set(true);
    this.totalAnswered.update(n => n + 1);
    if (this.selectedAnswer() === this.currentExercise().correct) {
      this.correctCount.update(n => n + 1);
    }
  }

  nextExercise() {
    const next = (this.exerciseIndex() + 1) % this.exercises.length;
    this.exerciseIndex.set(next);
    this.currentExercise.set(this.exercises[next]);
    this.selectedAnswer.set(null);
    this.showResult.set(false);
  }

  isCorrect() {
    return this.selectedAnswer() === this.currentExercise().correct;
  }

  levelLabel(level: string) {
    return ({ beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado' } as any)[level] || level;
  }

  categoryLabel(cat: string) {
    return ({ algebra: 'Álgebra', calculus: 'Cálculo', geometry: 'Geometría', statistics: 'Estadística', trigonometry: 'Trigonometría', arithmetic: 'Aritmética' } as any)[cat] || cat;
  }

  discount(course: Course) {
    return Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);
  }

  private mockCourses(): Course[] {
    const desc = '';
    return [
      { id: '1', title: 'Álgebra Desde Cero', description: desc, shortDescription: 'Fundamentos completos del álgebra para principiantes', category: 'algebra', level: 'beginner', price: 29, originalPrice: 49, currency: 'usd', thumbnailUrl: '', instructorName: 'Prof. García', topics: [], requirements: [], whatYouLearn: [], totalLessons: 45, totalExercises: 120, totalVideos: 45, totalHours: 18, rating: 4.9, reviewCount: 234, studentCount: 1820, isFeatured: true, slug: 'algebra-desde-cero' },
      { id: '2', title: 'Cálculo Diferencial', description: desc, shortDescription: 'Domina límites, derivadas y sus aplicaciones', category: 'calculus', level: 'intermediate', price: 39, originalPrice: 59, currency: 'usd', thumbnailUrl: '', instructorName: 'Prof. Martínez', topics: [], requirements: [], whatYouLearn: [], totalLessons: 60, totalExercises: 180, totalVideos: 60, totalHours: 24, rating: 4.8, reviewCount: 189, studentCount: 1240, isFeatured: true, slug: 'calculo-diferencial' },
      { id: '3', title: 'Geometría Analítica', description: desc, shortDescription: 'Puntos, líneas, cónicas y geometría espacial', category: 'geometry', level: 'intermediate', price: 29, originalPrice: 45, currency: 'usd', thumbnailUrl: '', instructorName: 'Prof. López', topics: [], requirements: [], whatYouLearn: [], totalLessons: 40, totalExercises: 90, totalVideos: 40, totalHours: 16, rating: 4.7, reviewCount: 145, studentCount: 890, isFeatured: false, slug: 'geometria-analitica' },
      { id: '4', title: 'Estadística y Probabilidad', description: desc, shortDescription: 'Estadística descriptiva, inferencial y probabilidad', category: 'statistics', level: 'intermediate', price: 34, originalPrice: 54, currency: 'usd', thumbnailUrl: '', instructorName: 'Prof. Rodríguez', topics: [], requirements: [], whatYouLearn: [], totalLessons: 50, totalExercises: 140, totalVideos: 50, totalHours: 20, rating: 4.9, reviewCount: 210, studentCount: 1560, isFeatured: true, slug: 'estadistica-probabilidad' },
      { id: '5', title: 'Trigonometría Completa', description: desc, shortDescription: 'Funciones trigonométricas, identidades y aplicaciones', category: 'trigonometry', level: 'intermediate', price: 0, originalPrice: 0, currency: 'usd', thumbnailUrl: '', instructorName: 'Prof. Sánchez', topics: [], requirements: [], whatYouLearn: [], totalLessons: 30, totalExercises: 80, totalVideos: 30, totalHours: 12, rating: 4.6, reviewCount: 98, studentCount: 2100, isFeatured: false, slug: 'trigonometria-completa' },
      { id: '6', title: 'Cálculo Integral', description: desc, shortDescription: 'Integrales definidas, indefinidas y sus aplicaciones', category: 'calculus', level: 'advanced', price: 49, originalPrice: 79, currency: 'usd', thumbnailUrl: '', instructorName: 'Prof. Martínez', topics: [], requirements: [], whatYouLearn: [], totalLessons: 70, totalExercises: 200, totalVideos: 70, totalHours: 28, rating: 4.9, reviewCount: 156, studentCount: 780, isFeatured: true, slug: 'calculo-integral' },
    ];
  }
}
