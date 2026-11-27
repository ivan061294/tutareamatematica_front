import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="logo">
              <span class="logo-icon">∑</span>
              <span>Math<span class="accent">Pro</span></span>
            </div>
            <p>La plataforma más completa para aprender matemáticas. Domina álgebra, cálculo, geometría y más con +500 ejercicios resueltos.</p>
            <div class="social-links">
              <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
              <a href="#" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Cursos</h4>
            <ul>
              <li><a routerLink="/cursos">Álgebra</a></li>
              <li><a routerLink="/cursos">Cálculo</a></li>
              <li><a routerLink="/cursos">Geometría</a></li>
              <li><a routerLink="/cursos">Estadística</a></li>
              <li><a routerLink="/cursos">Trigonometría</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Plataforma</h4>
            <ul>
              <li><a routerLink="/ejercicios">Ejercicios</a></li>
              <li><a routerLink="/videos">Videos HD</a></li>
              <li><a routerLink="/dashboard">Mi Cuenta</a></li>
              <li><a routerLink="/auth/registro">Registrarse</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Soporte</h4>
            <ul>
              <li><a routerLink="/contacto">Contacto</a></li>
              <li><a href="#">Preguntas Frecuentes</a></li>
              <li><a href="#">Política de Privacidad</a></li>
              <li><a href="#">Términos de Uso</a></li>
            </ul>
            <div class="newsletter">
              <h5>Newsletter</h5>
              <div class="newsletter-form">
                <input type="email" placeholder="Tu email..." />
                <button>→</button>
              </div>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© {{ year }} MathPro – Plataforma Educativa de Matemáticas. Todos los derechos reservados.</p>
          <div class="payment-badges">
            <i class="fab fa-cc-stripe"></i>
            <i class="fab fa-cc-visa"></i>
            <i class="fab fa-cc-mastercard"></i>
            <i class="fab fa-cc-paypal"></i>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #050510; border-top: 1px solid rgba(255,255,255,0.06);
      padding: 4rem 0 2rem; color: rgba(255,255,255,0.7);
    }
    .footer-container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; }
    .footer-grid {
      display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr;
      gap: 3rem; margin-bottom: 3rem;
    }
    .footer-brand .logo {
      display: flex; align-items: center; gap: 0.5rem;
      font-size: 1.4rem; font-weight: 800; color: white;
      font-family: 'Space Grotesk', sans-serif; margin-bottom: 1rem;
    }
    .logo-icon {
      width: 36px; height: 36px; background: var(--gradient);
      border-radius: 8px; display: flex; align-items: center;
      justify-content: center; color: white;
    }
    .accent { color: var(--accent); }
    .footer-brand p { font-size: 0.9rem; line-height: 1.7; margin-bottom: 1.5rem; }
    .social-links { display: flex; gap: 0.75rem; }
    .social-links a {
      width: 38px; height: 38px; background: rgba(255,255,255,0.06);
      border-radius: 8px; display: flex; align-items: center; justify-content: center;
      color: rgba(255,255,255,0.6); text-decoration: none; transition: all 0.2s;
    }
    .social-links a:hover { background: var(--gradient); color: white; }
    .footer-col h4 { color: white; font-weight: 700; margin-bottom: 1.25rem; font-size: 0.95rem; }
    .footer-col ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.6rem; }
    .footer-col a { color: rgba(255,255,255,0.6); text-decoration: none; font-size: 0.875rem; transition: color 0.2s; }
    .footer-col a:hover { color: var(--accent); }
    .newsletter h5 { color: white; margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 0.875rem; }
    .newsletter-form { display: flex; gap: 0; }
    .newsletter-form input {
      flex: 1; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
      border-right: none; border-radius: 8px 0 0 8px; padding: 0.5rem 0.75rem;
      color: white; font-size: 0.8rem; outline: none;
    }
    .newsletter-form input::placeholder { color: rgba(255,255,255,0.3); }
    .newsletter-form button {
      background: var(--gradient); border: none; border-radius: 0 8px 8px 0;
      color: white; padding: 0.5rem 0.75rem; cursor: pointer; font-size: 1rem;
    }
    .footer-bottom {
      border-top: 1px solid rgba(255,255,255,0.06); padding-top: 1.5rem;
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 1rem;
    }
    .footer-bottom p { font-size: 0.8rem; color: rgba(255,255,255,0.4); }
    .payment-badges { display: flex; gap: 0.75rem; font-size: 1.8rem; color: rgba(255,255,255,0.3); }
    @media (max-width: 768px) {
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .footer-brand { grid-column: 1 / -1; }
    }
    @media (max-width: 480px) {
      .footer-grid { grid-template-columns: 1fr; }
      .footer-bottom { flex-direction: column; text-align: center; }
    }
  `],
})
export class FooterComponent {
  year = new Date().getFullYear();
}
