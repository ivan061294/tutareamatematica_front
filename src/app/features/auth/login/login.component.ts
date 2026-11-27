import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-form">
      <h1>Bienvenido de nuevo</h1>
      <p>Ingresa a tu cuenta para continuar aprendiendo</p>

      @if (error()) {
        <div class="alert-error"><i class="fas fa-exclamation-circle"></i> {{ error() }}</div>
      }

      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>Email</label>
          <div class="input-wrap">
            <i class="fas fa-envelope"></i>
            <input type="email" [(ngModel)]="email" name="email" placeholder="tu@email.com" required>
          </div>
        </div>

        <div class="form-group">
          <label>Contraseña</label>
          <div class="input-wrap">
            <i class="fas fa-lock"></i>
            <input [type]="showPass() ? 'text' : 'password'" [(ngModel)]="password" name="password" placeholder="••••••••" required>
            <button type="button" class="toggle-pass" (click)="showPass.set(!showPass())">
              <i [class]="showPass() ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </button>
          </div>
        </div>

        <button type="submit" class="btn-auth" [disabled]="loading()">
          @if (loading()) { <i class="fas fa-spinner fa-spin"></i> }
          Iniciar Sesión
        </button>
      </form>

      <p class="auth-link">
        ¿No tienes cuenta? <a routerLink="/auth/registro">Regístrate gratis</a>
      </p>
    </div>
  `,
  styles: [`
    .auth-form { width: 100%; max-width: 400px; display: flex; flex-direction: column; gap: 1.25rem; }
    .auth-form h1 { font-size: 1.75rem; font-weight: 800; color: white; margin: 0; }
    .auth-form > p { color: rgba(255,255,255,0.6); font-size: 0.9rem; margin: 0; }
    .alert-error { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); color: #fca5a5; padding: 0.875rem 1rem; border-radius: 10px; font-size: 0.875rem; display: flex; align-items: center; gap: 0.5rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .form-group label { color: rgba(255,255,255,0.7); font-size: 0.875rem; font-weight: 500; }
    .input-wrap { position: relative; }
    .input-wrap i:first-child { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,0.3); font-size: 0.9rem; }
    .input-wrap input { width: 100%; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; padding: 0.875rem 3rem 0.875rem 2.75rem; color: white; font-size: 0.9rem; outline: none; transition: border-color 0.2s; box-sizing: border-box; }
    .input-wrap input:focus { border-color: rgba(99,102,241,0.6); }
    .input-wrap input::placeholder { color: rgba(255,255,255,0.25); }
    .toggle-pass { position: absolute; right: 0.875rem; top: 50%; transform: translateY(-50%); background: none; border: none; color: rgba(255,255,255,0.3); cursor: pointer; padding: 0.25rem; }
    .btn-auth { width: 100%; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.925rem; border-radius: 10px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
    .btn-auth:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
    .btn-auth:disabled { opacity: 0.6; cursor: default; }
    .auth-link { text-align: center; color: rgba(255,255,255,0.5); font-size: 0.875rem; }
    .auth-link a { color: #a5b4fc; text-decoration: none; font-weight: 600; }
  `],
})
export class LoginComponent {
  email = ''; password = '';
  loading = signal(false);
  error = signal('');
  showPass = signal(false);

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.email || !this.password) return;
    this.loading.set(true); this.error.set('');

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (e) => {
        this.error.set(e.error?.message || 'Credenciales inválidas');
        this.loading.set(false);
      },
    });
  }
}
