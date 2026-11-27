import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="contact-page">
      <div class="contact-hero">
        <div class="container">
          <div class="section-tag">Contacto</div>
          <h1>¿Tienes preguntas? <span class="gradient-text">Estamos aquí</span></h1>
          <p>Nuestro equipo responde en menos de 24 horas</p>
        </div>
      </div>

      <div class="container contact-body">
        <div class="contact-grid">
          <div class="contact-info">
            <h2>Información de Contacto</h2>
            <div class="contact-items">
              @for (item of contactItems; track item.label) {
                <div class="contact-item">
                  <div class="ci-icon"><i [class]="item.icon"></i></div>
                  <div>
                    <strong>{{ item.label }}</strong>
                    <p>{{ item.value }}</p>
                  </div>
                </div>
              }
            </div>

            <div class="faq-section">
              <h3>Preguntas Frecuentes</h3>
              @for (faq of faqs; track faq.q) {
                <div class="faq-item" [class.open]="faq.open" (click)="faq.open = !faq.open">
                  <div class="faq-q">
                    {{ faq.q }}
                    <i [class]="faq.open ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
                  </div>
                  @if (faq.open) {
                    <div class="faq-a">{{ faq.a }}</div>
                  }
                </div>
              }
            </div>
          </div>

          <div class="contact-form-card">
            <h2>Envíanos un mensaje</h2>
            @if (sent()) {
              <div class="success-msg">
                <i class="fas fa-check-circle"></i>
                <h3>¡Mensaje enviado!</h3>
                <p>Te responderemos en menos de 24 horas a tu email.</p>
              </div>
            } @else {
              <form (ngSubmit)="onSubmit()">
                <div class="form-row">
                  <div class="form-group">
                    <label>Nombre</label>
                    <input type="text" [(ngModel)]="name" name="name" placeholder="Tu nombre" required>
                  </div>
                  <div class="form-group">
                    <label>Email</label>
                    <input type="email" [(ngModel)]="email" name="email" placeholder="tu@email.com" required>
                  </div>
                </div>
                <div class="form-group">
                  <label>Asunto</label>
                  <select [(ngModel)]="subject" name="subject">
                    <option value="">Selecciona un asunto</option>
                    <option value="curso">Consulta sobre cursos</option>
                    <option value="pago">Problema con pago</option>
                    <option value="tecnico">Soporte técnico</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Mensaje</label>
                  <textarea [(ngModel)]="message" name="message" rows="5" placeholder="Escribe tu mensaje..." required></textarea>
                </div>
                <button type="submit" class="btn-send" [disabled]="sending()">
                  @if (sending()) { <i class="fas fa-spinner fa-spin"></i> }
                  Enviar Mensaje
                </button>
              </form>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-page { min-height: 100vh; }
    .contact-hero { padding: 7rem 0 3rem; text-align: center; background: radial-gradient(ellipse at top, rgba(6,182,212,0.1) 0%, transparent 60%); border-bottom: 1px solid rgba(255,255,255,0.06); }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; }
    .section-tag { display: inline-block; background: rgba(6,182,212,0.15); border: 1px solid rgba(6,182,212,0.3); color: #67e8f9; padding: 0.35rem 1rem; border-radius: 100px; font-size: 0.8rem; font-weight: 600; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .contact-hero h1 { font-size: 2.5rem; font-weight: 900; color: white; margin-bottom: 0.75rem; }
    .contact-hero p { color: rgba(255,255,255,0.6); }
    .gradient-text { background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .contact-body { padding: 3rem 1.5rem 5rem; }
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
    .contact-info h2, .contact-form-card h2 { color: white; font-size: 1.4rem; font-weight: 800; margin-bottom: 1.5rem; }
    .contact-items { display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 2.5rem; }
    .contact-item { display: flex; gap: 1rem; align-items: flex-start; }
    .ci-icon { width: 44px; height: 44px; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #a5b4fc; flex-shrink: 0; }
    .contact-item strong { display: block; color: white; font-size: 0.875rem; margin-bottom: 0.25rem; }
    .contact-item p { color: rgba(255,255,255,0.6); font-size: 0.875rem; margin: 0; }
    .faq-section h3 { color: white; font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem; }
    .faq-item { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 1rem 1.25rem; cursor: pointer; margin-bottom: 0.5rem; transition: all 0.2s; }
    .faq-item.open { border-color: rgba(99,102,241,0.3); }
    .faq-q { display: flex; justify-content: space-between; align-items: center; color: rgba(255,255,255,0.85); font-size: 0.875rem; font-weight: 500; }
    .faq-q i { color: rgba(255,255,255,0.4); font-size: 0.75rem; }
    .faq-a { color: rgba(255,255,255,0.6); font-size: 0.85rem; margin-top: 0.75rem; line-height: 1.6; }
    .contact-form-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 2rem; display: flex; flex-direction: column; gap: 1.25rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
    .form-group label { color: rgba(255,255,255,0.7); font-size: 0.85rem; font-weight: 500; }
    .form-group input, .form-group select, .form-group textarea { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 0.75rem 1rem; color: white; font-size: 0.875rem; outline: none; transition: border-color 0.2s; font-family: inherit; resize: vertical; }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: rgba(99,102,241,0.5); }
    .form-group input::placeholder, .form-group textarea::placeholder { color: rgba(255,255,255,0.25); }
    .form-group select option { background: #1a1a3e; color: white; }
    .btn-send { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.925rem; border-radius: 10px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
    .btn-send:disabled { opacity: 0.6; cursor: default; }
    .success-msg { text-align: center; padding: 3rem 1rem; display: flex; flex-direction: column; align-items: center; gap: 1rem; }
    .success-msg i { font-size: 3rem; color: #10b981; }
    .success-msg h3 { color: white; font-size: 1.25rem; margin: 0; }
    .success-msg p { color: rgba(255,255,255,0.6); margin: 0; }
    @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr; } .form-row { grid-template-columns: 1fr; } }
  `],
})
export class ContactComponent {
  name = ''; email = ''; subject = ''; message = '';
  sending = signal(false); sent = signal(false);

  contactItems = [
    { icon: 'fas fa-envelope', label: 'Email', value: 'soporte@mathpro.com' },
    { icon: 'fas fa-clock', label: 'Horario de atención', value: 'Lunes a Viernes, 9am - 6pm' },
    { icon: 'fas fa-comment-dots', label: 'Chat en vivo', value: 'Disponible en el dashboard' },
    { icon: 'fab fa-whatsapp', label: 'WhatsApp', value: '+1 (555) 123-4567' },
  ];

  faqs = [
    { q: '¿Puedo probar la plataforma gratis?', a: 'Sí, tenemos un plan gratuito con acceso a contenido introductorio y 5 ejercicios por día.', open: false },
    { q: '¿Hay garantía de devolución?', a: 'Ofrecemos 30 días de garantía completa. Si no estás satisfecho, te devolvemos el dinero.', open: false },
    { q: '¿Los certificados tienen validez?', a: 'Nuestros certificados son reconocidos digitalmente y puedes compartirlos en LinkedIn.', open: false },
    { q: '¿Puedo descargar el contenido?', a: 'El plan Anual incluye acceso a materiales descargables exclusivos.', open: false },
  ];

  onSubmit() {
    this.sending.set(true);
    setTimeout(() => { this.sending.set(false); this.sent.set(true); }, 1500);
  }
}
