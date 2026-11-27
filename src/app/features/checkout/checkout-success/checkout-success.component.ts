import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PaymentsService } from '../../../core/services/payments.service';

@Component({
  selector: 'app-checkout-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="success-page">
      <div class="success-card">
        @if (verifying()) {
          <div class="spinner"></div>
          <h2>Verificando tu pago...</h2>
        } @else if (success()) {
          <div class="success-icon">
            <i class="fas fa-check-circle"></i>
          </div>
          <h2>¡Pago exitoso!</h2>
          <p>Tu inscripción fue procesada correctamente. ¡Ahora puedes acceder a tu curso!</p>
          <div class="success-actions">
            <a routerLink="/dashboard" class="btn-primary">Ir a Mis Cursos</a>
            <a routerLink="/cursos" class="btn-secondary">Ver más cursos</a>
          </div>
        } @else {
          <div class="error-icon"><i class="fas fa-times-circle"></i></div>
          <h2>Error en el pago</h2>
          <p>No pudimos verificar tu pago. Contacta a soporte si el problema persiste.</p>
          <a routerLink="/cursos" class="btn-primary">Volver a cursos</a>
        }
      </div>
    </div>
  `,
  styles: [`
    .success-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2rem; }
    .success-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 3rem; max-width: 480px; width: 100%; text-align: center; display: flex; flex-direction: column; gap: 1.5rem; align-items: center; }
    .spinner { width: 50px; height: 50px; border: 3px solid rgba(255,255,255,0.1); border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .success-icon { font-size: 4rem; color: #10b981; }
    .error-icon { font-size: 4rem; color: #ef4444; }
    h2 { color: white; font-size: 1.75rem; font-weight: 800; margin: 0; }
    p { color: rgba(255,255,255,0.7); line-height: 1.6; margin: 0; }
    .success-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
    .btn-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; text-decoration: none; padding: 0.875rem 1.75rem; border-radius: 12px; font-weight: 700; transition: all 0.2s; }
    .btn-secondary { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); color: white; text-decoration: none; padding: 0.875rem 1.75rem; border-radius: 12px; font-weight: 600; transition: all 0.2s; }
  `],
})
export class CheckoutSuccessComponent implements OnInit {
  verifying = signal(true);
  success = signal(false);

  constructor(private route: ActivatedRoute, private paymentsService: PaymentsService) {}

  ngOnInit() {
    const sessionId = this.route.snapshot.queryParamMap.get('session_id');
    if (!sessionId) { this.verifying.set(false); return; }

    this.paymentsService.verifySession(sessionId).subscribe({
      next: res => { this.success.set(res.status === 'paid'); this.verifying.set(false); },
      error: () => this.verifying.set(false),
    });
  }
}
