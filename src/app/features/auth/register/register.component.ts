import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-form">
      <h1>Crea tu cuenta gratis</h1>
      <p>Únete a +15,000 estudiantes que aprenden con MathPro</p>

      @if (error()) {
        <div class="alert-error"><i class="fas fa-exclamation-circle"></i> {{ error() }}</div>
      }

      <form (ngSubmit)="onSubmit()">
        <div class="name-row">
          <div class="form-group">
            <label>Nombre</label>
            <input type="text" [(ngModel)]="firstName" name="firstName" placeholder="Juan" required>
          </div>
          <div class="form-group">
            <label>Apellido</label>
            <input type="text" [(ngModel)]="lastName" name="lastName" placeholder="García" required>
          </div>
        </div>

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
            <input [type]="showPass() ? 'text' : 'password'" [(ngModel)]="password" name="password" placeholder="Mínimo 8 caracteres" required minlength="8">
            <button type="button" class="toggle-pass" (click)="showPass.set(!showPass())">
              <i [class]="showPass() ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </button>
          </div>
        </div>

        <div class="terms">
          <label class="checkbox-label">
            <input type="checkbox" [(ngModel)]="acceptTerms" name="terms">
            Acepto los <a href="#">Términos de Uso</a> y <a href="#">Política de Privacidad</a>
          </label>
        </div>

        <button type="submit" class="btn-auth" [disabled]="loading() || !acceptTerms">
          @if (loading()) { <i class="fas fa-spinner fa-spin"></i> }
          Crear Cuenta Gratis
        </button>
      </form>

      <p class="auth-link">
        ¿Ya tienes cuenta? <a routerLink="/auth/login">Iniciar sesión</a>
      </p>
    </div>
  `,
  styles: [`
    .auth-form { width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: 1.15rem; }
    .auth-form h1 { font-size: 1.65rem; font-weight: 800; color: white; margin: 0; }
    .auth-form > p { color: rgba(255,255,255,0.6); font-size: 0.875rem; margin: 0; }
    .alert-error { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); color: #fca5a5; padding: 0.875rem 1rem; border-radius: 10px; font-size: 0.875rem; display: flex; align-items: center; gap: 0.5rem; }
    .name-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
    .form-group label { color: rgba(255,255,255,0.7); font-size: 0.85rem; font-weight: 500; }
    .form-group input { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; padding: 0.8rem 1rem; color: white; font-size: 0.875rem; outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box; }
    .form-group input:focus { border-color: rgba(99,102,241,0.6); }
    .form-group input::placeholder { color: rgba(255,255,255,0.25); }
    .input-wrap { position: relative; }
    .input-wrap i:first-child { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,0.3); font-size: 0.875rem; }
    .input-wrap input { padding-left: 2.75rem !important; }
    .toggle-pass { position: absolute; right: 0.875rem; top: 50%; transform: translateY(-50%); background: none; border: none; color: rgba(255,255,255,0.3); cursor: pointer; }
    .terms { font-size: 0.8rem; }
    .checkbox-label { display: flex; align-items: flex-start; gap: 0.5rem; color: rgba(255,255,255,0.6); cursor: pointer; line-height: 1.5; }
    .checkbox-label a { color: #a5b4fc; text-decoration: none; }
    .btn-auth { width: 100%; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.9rem; border-radius: 10px; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
    .btn-auth:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
    .btn-auth:disabled { opacity: 0.5; cursor: default; }
    .auth-link { text-align: center; color: rgba(255,255,255,0.5); font-size: 0.875rem; }
    .auth-link a { color: #a5b4fc; text-decoration: none; font-weight: 600; }
  `],
})
export class RegisterComponent {
  firstName = ''; lastName = ''; email = ''; password = ''; acceptTerms = false;
  loading = signal(false); error = signal(''); showPass = signal(false);

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.firstName || !this.email || !this.password) return;
    this.loading.set(true); this.error.set('');

    this.authService.register({ email: this.email, password: this.password, firstName: this.firstName, lastName: this.lastName }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (e) => { this.error.set(e.error?.message || 'Error al crear la cuenta'); this.loading.set(false); },
    });
  }
}
