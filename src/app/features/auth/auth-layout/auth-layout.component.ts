import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="auth-wrapper">
      <div class="auth-brand">
        <a routerLink="/" class="brand-logo">
          <span class="logo-icon">∑</span>
          <span>Math<span class="accent">Pro</span></span>
        </a>
        <div class="brand-content">
          <h2>Aprende matemáticas de manera efectiva</h2>
          <div class="brand-features">
            <div class="bf"><i class="fas fa-check-circle"></i> +500 ejercicios resueltos</div>
            <div class="bf"><i class="fas fa-check-circle"></i> Videos HD paso a paso</div>
            <div class="bf"><i class="fas fa-check-circle"></i> Asistente IA 24/7</div>
            <div class="bf"><i class="fas fa-check-circle"></i> Certificados digitales</div>
          </div>
          <div class="brand-testimonial">
            <img src="https://ui-avatars.com/api/?name=Carlos+M&background=6366f1&color=fff" alt="">
            <div>
              <p>"Pasé de reprobar a ser de los mejores gracias a MathPro"</p>
              <strong>Carlos M. — Ingeniería</strong>
            </div>
          </div>
        </div>
      </div>
      <div class="auth-form-wrapper">
        <router-outlet />
      </div>
    </div>
  `,
  styles: [`
    .auth-wrapper { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }
    .auth-brand {
      background: linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15));
      border-right: 1px solid rgba(255,255,255,0.08);
      padding: 2.5rem; display: flex; flex-direction: column; gap: 3rem;
    }
    .brand-logo { display: flex; align-items: center; gap: 0.5rem; text-decoration: none; font-size: 1.5rem; font-weight: 800; color: white; font-family: 'Space Grotesk', sans-serif; }
    .logo-icon { width: 42px; height: 42px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; }
    .accent { color: #a5b4fc; }
    .brand-content { flex: 1; display: flex; flex-direction: column; gap: 2rem; justify-content: center; }
    .brand-content h2 { font-size: 2rem; font-weight: 800; color: white; line-height: 1.2; }
    .brand-features { display: flex; flex-direction: column; gap: 1rem; }
    .bf { display: flex; align-items: center; gap: 0.75rem; color: rgba(255,255,255,0.8); }
    .bf i { color: #10b981; }
    .brand-testimonial { display: flex; gap: 1rem; align-items: center; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 1.25rem; margin-top: 1rem; }
    .brand-testimonial img { width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0; }
    .brand-testimonial p { color: rgba(255,255,255,0.8); font-size: 0.875rem; margin: 0 0 0.4rem; line-height: 1.5; }
    .brand-testimonial strong { color: #a5b4fc; font-size: 0.8rem; }
    .auth-form-wrapper { display: flex; align-items: center; justify-content: center; padding: 2.5rem; }
    @media (max-width: 768px) {
      .auth-wrapper { grid-template-columns: 1fr; }
      .auth-brand { display: none; }
    }
  `],
})
export class AuthLayoutComponent {}
