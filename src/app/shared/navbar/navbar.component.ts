import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled()">
      <div class="nav-container">
        <a routerLink="/" class="nav-logo">
          <span class="logo-icon">∑</span>
          <span class="logo-text">Math<span class="logo-accent">Pro</span></span>
        </a>

        <ul class="nav-links" [class.open]="menuOpen()">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Inicio</a></li>
          <li><a routerLink="/cursos" routerLinkActive="active">Cursos</a></li>
          <li><a routerLink="/ejercicios" routerLinkActive="active">Ejercicios</a></li>
          <li><a routerLink="/videos" routerLinkActive="active">Videos</a></li>
          <li><a routerLink="/contacto" routerLinkActive="active">Contacto</a></li>
        </ul>

        <div class="nav-actions">
          @if (auth.isLoggedIn()) {
            <a routerLink="/dashboard" class="btn-ghost">
              <i class="fas fa-user-circle"></i>
              {{ auth.user()?.firstName }}
            </a>
            <button class="btn-outline" (click)="auth.logout()">Salir</button>
          } @else {
            <a routerLink="/auth/login" class="btn-ghost">Iniciar Sesión</a>
            <a routerLink="/auth/registro" class="btn-primary">Empezar Gratis</a>
          }
        </div>

        <button class="menu-toggle" (click)="menuOpen.set(!menuOpen())">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      background: rgba(10, 10, 30, 0.85);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      transition: all 0.3s ease;
    }
    .navbar.scrolled {
      background: rgba(10, 10, 30, 0.98);
      box-shadow: 0 4px 30px rgba(0,0,0,0.3);
    }
    .nav-container {
      max-width: 1280px; margin: 0 auto;
      padding: 0 1.5rem;
      height: 70px;
      display: flex; align-items: center; gap: 2rem;
    }
    .nav-logo {
      display: flex; align-items: center; gap: 0.5rem;
      text-decoration: none; font-size: 1.5rem; font-weight: 800;
      color: white; font-family: 'Space Grotesk', sans-serif;
    }
    .logo-icon {
      width: 40px; height: 40px; background: var(--gradient);
      border-radius: 10px; display: flex; align-items: center;
      justify-content: center; font-size: 1.2rem;
    }
    .logo-accent { color: var(--accent); }
    .nav-links {
      display: flex; list-style: none; gap: 0.25rem; margin: 0; padding: 0;
      flex: 1; justify-content: center;
    }
    .nav-links a {
      color: rgba(255,255,255,0.75); text-decoration: none;
      padding: 0.5rem 1rem; border-radius: 8px;
      font-size: 0.9rem; font-weight: 500;
      transition: all 0.2s;
    }
    .nav-links a:hover, .nav-links a.active {
      color: white; background: rgba(255,255,255,0.08);
    }
    .nav-links a.active { color: var(--accent); }
    .nav-actions { display: flex; align-items: center; gap: 0.75rem; }
    .btn-ghost {
      color: rgba(255,255,255,0.8); text-decoration: none;
      padding: 0.5rem 1rem; border-radius: 8px; font-size: 0.9rem;
      transition: all 0.2s; display: flex; align-items: center; gap: 0.5rem;
    }
    .btn-ghost:hover { color: white; background: rgba(255,255,255,0.08); }
    .btn-outline {
      background: transparent; border: 1px solid rgba(255,255,255,0.3);
      color: white; padding: 0.5rem 1rem; border-radius: 8px;
      cursor: pointer; font-size: 0.85rem; transition: all 0.2s;
    }
    .btn-outline:hover { border-color: white; }
    .btn-primary {
      background: var(--gradient); color: white; text-decoration: none;
      padding: 0.6rem 1.25rem; border-radius: 8px; font-size: 0.9rem;
      font-weight: 600; transition: all 0.2s; white-space: nowrap;
    }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
    .menu-toggle { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 0.5rem; }
    .menu-toggle span { display: block; width: 24px; height: 2px; background: white; border-radius: 2px; transition: all 0.3s; }

    @media (max-width: 768px) {
      .nav-links {
        display: none; position: fixed; top: 70px; left: 0; right: 0;
        flex-direction: column; background: rgba(10,10,30,0.98);
        padding: 1rem; gap: 0; justify-content: flex-start;
        border-bottom: 1px solid rgba(255,255,255,0.08);
      }
      .nav-links.open { display: flex; }
      .nav-links a { padding: 1rem; border-radius: 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
      .nav-actions { display: none; }
      .menu-toggle { display: flex; margin-left: auto; }
    }
  `],
})
export class NavbarComponent {
  isScrolled = signal(false);
  menuOpen = signal(false);

  constructor(public auth: AuthService) {}

  @HostListener('window:scroll')
  onScroll() { this.isScrolled.set(window.scrollY > 20); }
}
