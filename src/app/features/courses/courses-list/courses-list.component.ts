import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CoursesService } from '../../../core/services/courses.service';
import { Course } from '../../../core/models/course.model';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './courses-list.component.html',
  styles: [`
    .page-header {
      padding: 8rem 0 3rem; background: radial-gradient(ellipse at top, rgba(99,102,241,0.1) 0%, transparent 60%);
      text-align: center;
    }
    .page-header h1 { font-size: 2.5rem; font-weight: 900; color: white; margin-bottom: 0.75rem; }
    .page-header p { color: rgba(255,255,255,0.6); margin-bottom: 2rem; }
    .search-bar { max-width: 500px; margin: 0 auto; position: relative; }
    .search-bar i { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,0.4); }
    .search-bar input {
      width: 100%; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px; padding: 0.875rem 1rem 0.875rem 2.75rem; color: white; font-size: 0.95rem; outline: none;
      transition: border-color 0.2s; box-sizing: border-box;
    }
    .search-bar input:focus { border-color: rgba(99,102,241,0.5); }
    .search-bar input::placeholder { color: rgba(255,255,255,0.3); }

    .container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; }
    .page-body { display: grid; grid-template-columns: 260px 1fr; gap: 2.5rem; padding: 2.5rem 1.5rem 4rem; }

    .filters { position: sticky; top: 90px; height: fit-content; }
    .filters h3 { color: white; font-weight: 700; margin-bottom: 1.5rem; }
    .filter-group { margin-bottom: 1.75rem; }
    .filter-group > label:first-child { color: rgba(255,255,255,0.5); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.75rem; display: block; }
    .checkbox-label { display: flex; align-items: center; gap: 0.6rem; color: rgba(255,255,255,0.7); font-size: 0.875rem; padding: 0.4rem 0; cursor: pointer; }
    .checkbox-label:hover { color: white; }
    .btn-clear { background: none; border: 1px solid rgba(255,255,255,0.12); color: rgba(255,255,255,0.5); padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-size: 0.85rem; width: 100%; transition: all 0.2s; }
    .btn-clear:hover { color: white; border-color: rgba(255,255,255,0.3); }

    .results-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; color: rgba(255,255,255,0.6); font-size: 0.875rem; }
    .results-header select { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 0.4rem 0.75rem; border-radius: 8px; outline: none; cursor: pointer; }

    .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
    .course-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; overflow: hidden; cursor: pointer; transition: all 0.3s; }
    .course-card:hover { transform: translateY(-4px); border-color: rgba(99,102,241,0.3); }
    .card-thumb { height: 160px; position: relative; }
    .thumb-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.3s; }
    .course-card:hover .thumb-img { transform: scale(1.04); }
    .thumb-placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.2)); display: flex; align-items: center; justify-content: center; font-size: 3rem; color: rgba(255,255,255,0.3); }
    .card-level { position: absolute; top: 0.75rem; left: 0.75rem; padding: 0.2rem 0.65rem; border-radius: 100px; font-size: 0.7rem; font-weight: 600; }
    .card-level.beginner { background: rgba(16,185,129,0.2); color: #6ee7b7; }
    .card-level.intermediate { background: rgba(245,158,11,0.2); color: #fcd34d; }
    .card-level.advanced { background: rgba(239,68,68,0.2); color: #fca5a5; }
    .card-body { padding: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; }
    .card-category { font-size: 0.7rem; color: #a5b4fc; text-transform: uppercase; letter-spacing: 0.05em; }
    .card-body h3 { color: white; font-size: 1rem; font-weight: 700; margin: 0; line-height: 1.3; }
    .card-body p { color: rgba(255,255,255,0.6); font-size: 0.8rem; margin: 0; }
    .card-meta { display: flex; gap: 1rem; font-size: 0.775rem; color: rgba(255,255,255,0.5); flex-wrap: wrap; }
    .card-meta i { color: #6366f1; margin-right: 0.25rem; }
    .card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 0.75rem; border-top: 1px solid rgba(255,255,255,0.06); }
    .card-price strong { color: white; font-size: 1.15rem; font-weight: 800; }
    .original { color: rgba(255,255,255,0.3); text-decoration: line-through; font-size: 0.8rem; margin-left: 0.4rem; }
    .card-rating { color: #fbbf24; font-size: 0.875rem; font-weight: 600; display: flex; align-items: center; gap: 0.25rem; }

    .empty-state { text-align: center; padding: 4rem; color: rgba(255,255,255,0.5); }
    .empty-state i { font-size: 3rem; margin-bottom: 1rem; }
    .empty-state h3 { color: white; margin-bottom: 0.5rem; }
    .btn-primary-sm { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.6rem 1.25rem; border-radius: 8px; cursor: pointer; font-weight: 600; margin-top: 1rem; }

    .gradient-text { background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

    @media (max-width: 900px) {
      .page-body { grid-template-columns: 1fr; }
      .filters { position: static; display: flex; gap: 1.5rem; flex-wrap: wrap; }
      .filter-group { margin: 0; min-width: 150px; }
    }
  `],
})
export class CoursesListComponent implements OnInit {
  allCourses = signal<Course[]>([]);
  filteredCourses = signal<Course[]>([]);

  search = '';
  selectedCategory = 'all';
  selectedLevel = 'all';
  selectedPrice = 'all';
  sortBy = 'featured';

  categories = [
    { value: 'all', label: 'Todos' },
    { value: 'algebra', label: 'Álgebra' },
    { value: 'calculus', label: 'Cálculo' },
    { value: 'geometry', label: 'Geometría' },
    { value: 'statistics', label: 'Estadística' },
    { value: 'trigonometry', label: 'Trigonometría' },
    { value: 'arithmetic', label: 'Aritmética' },
  ];

  levels = [
    { value: 'all', label: 'Todos' },
    { value: 'beginner', label: 'Básico' },
    { value: 'intermediate', label: 'Intermedio' },
    { value: 'advanced', label: 'Avanzado' },
  ];

  priceFilters = [
    { value: 'all', label: 'Todos' },
    { value: 'free', label: 'Gratuitos' },
    { value: 'paid', label: 'De pago' },
  ];

  constructor(private coursesService: CoursesService) {}

  ngOnInit() {
    this.coursesService.getAll().subscribe({
      next: res => { this.allCourses.set(res.items); this.filteredCourses.set(res.items); },
      error: () => {},
    });
  }

  applyFilters() {
    let result = [...this.allCourses()];
    if (this.search) result = result.filter(c => c.title.toLowerCase().includes(this.search.toLowerCase()));
    if (this.selectedCategory !== 'all') result = result.filter(c => c.category === this.selectedCategory);
    if (this.selectedLevel !== 'all') result = result.filter(c => c.level === this.selectedLevel);
    if (this.selectedPrice === 'free') result = result.filter(c => c.price === 0);
    if (this.selectedPrice === 'paid') result = result.filter(c => c.price > 0);
    if (this.sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (this.sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (this.sortBy === 'rating') result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    this.filteredCourses.set(result);
  }

  clearFilters() {
    this.search = ''; this.selectedCategory = 'all';
    this.selectedLevel = 'all'; this.selectedPrice = 'all'; this.sortBy = 'featured';
    this.filteredCourses.set(this.allCourses());
  }

  levelLabel(l: string) {
    return ({ beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado' } as any)[l] || l;
  }

  categoryLabel(c: string) {
    return ({ algebra: 'Álgebra', calculus: 'Cálculo', geometry: 'Geometría', statistics: 'Estadística', trigonometry: 'Trigonometría', arithmetic: 'Aritmética' } as any)[c] || c;
  }
}
