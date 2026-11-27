import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-CJV2N3PH.js";
import {
  CommonModule,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-R7QVGOXT.js";

// src/app/features/contact/contact.component.ts
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.q;
function ContactComponent_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 14);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275classMap(item_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.value);
  }
}
function ContactComponent_For_23_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const faq_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(faq_r3.a);
  }
}
function ContactComponent_For_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275listener("click", function ContactComponent_For_23_Template_div_click_0_listener() {
      const faq_r3 = \u0275\u0275restoreView(_r2).$implicit;
      return \u0275\u0275resetView(faq_r3.open = !faq_r3.open);
    });
    \u0275\u0275elementStart(1, "div", 16);
    \u0275\u0275text(2);
    \u0275\u0275element(3, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ContactComponent_For_23_Conditional_4_Template, 2, 1, "div", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const faq_r3 = ctx.$implicit;
    \u0275\u0275classProp("open", faq_r3.open);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", faq_r3.q, " ");
    \u0275\u0275advance();
    \u0275\u0275classMap(faq_r3.open ? "fas fa-chevron-up" : "fas fa-chevron-down");
    \u0275\u0275advance();
    \u0275\u0275conditional(4, faq_r3.open ? 4 : -1);
  }
}
function ContactComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "\xA1Mensaje enviado!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Te responderemos en menos de 24 horas a tu email.");
    \u0275\u0275elementEnd()();
  }
}
function ContactComponent_Conditional_28_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 32);
  }
}
function ContactComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 19);
    \u0275\u0275listener("ngSubmit", function ContactComponent_Conditional_28_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onSubmit());
    });
    \u0275\u0275elementStart(1, "div", 20)(2, "div", 21)(3, "label");
    \u0275\u0275text(4, "Nombre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_28_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.name, $event) || (ctx_r4.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21)(7, "label");
    \u0275\u0275text(8, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_28_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.email, $event) || (ctx_r4.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 21)(11, "label");
    \u0275\u0275text(12, "Asunto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "select", 24);
    \u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_28_Template_select_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.subject, $event) || (ctx_r4.subject = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(14, "option", 25);
    \u0275\u0275text(15, "Selecciona un asunto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "option", 26);
    \u0275\u0275text(17, "Consulta sobre cursos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "option", 27);
    \u0275\u0275text(19, "Problema con pago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 28);
    \u0275\u0275text(21, "Soporte t\xE9cnico");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "option", 29);
    \u0275\u0275text(23, "Otro");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 21)(25, "label");
    \u0275\u0275text(26, "Mensaje");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "textarea", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_28_Template_textarea_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.message, $event) || (ctx_r4.message = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 31);
    \u0275\u0275template(29, ContactComponent_Conditional_28_Conditional_29_Template, 1, 0, "i", 32);
    \u0275\u0275text(30, " Enviar Mensaje ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.email);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.subject);
    \u0275\u0275advance(14);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.message);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r4.sending());
    \u0275\u0275advance();
    \u0275\u0275conditional(29, ctx_r4.sending() ? 29 : -1);
  }
}
var ContactComponent = class _ContactComponent {
  constructor() {
    this.name = "";
    this.email = "";
    this.subject = "";
    this.message = "";
    this.sending = signal(false);
    this.sent = signal(false);
    this.contactItems = [
      { icon: "fas fa-envelope", label: "Email", value: "soporte@mathpro.com" },
      { icon: "fas fa-clock", label: "Horario de atenci\xF3n", value: "Lunes a Viernes, 9am - 6pm" },
      { icon: "fas fa-comment-dots", label: "Chat en vivo", value: "Disponible en el dashboard" },
      { icon: "fab fa-whatsapp", label: "WhatsApp", value: "+1 (555) 123-4567" }
    ];
    this.faqs = [
      { q: "\xBFPuedo probar la plataforma gratis?", a: "S\xED, tenemos un plan gratuito con acceso a contenido introductorio y 5 ejercicios por d\xEDa.", open: false },
      { q: "\xBFHay garant\xEDa de devoluci\xF3n?", a: "Ofrecemos 30 d\xEDas de garant\xEDa completa. Si no est\xE1s satisfecho, te devolvemos el dinero.", open: false },
      { q: "\xBFLos certificados tienen validez?", a: "Nuestros certificados son reconocidos digitalmente y puedes compartirlos en LinkedIn.", open: false },
      { q: "\xBFPuedo descargar el contenido?", a: "El plan Anual incluye acceso a materiales descargables exclusivos.", open: false }
    ];
  }
  onSubmit() {
    this.sending.set(true);
    setTimeout(() => {
      this.sending.set(false);
      this.sent.set(true);
    }, 1500);
  }
  static {
    this.\u0275fac = function ContactComponent_Factory(t) {
      return new (t || _ContactComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContactComponent, selectors: [["app-contact"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 29, vars: 1, consts: [[1, "contact-page"], [1, "contact-hero"], [1, "container"], [1, "section-tag"], [1, "gradient-text"], [1, "container", "contact-body"], [1, "contact-grid"], [1, "contact-info"], [1, "contact-items"], [1, "contact-item"], [1, "faq-section"], [1, "faq-item", 3, "open"], [1, "contact-form-card"], [1, "success-msg"], [1, "ci-icon"], [1, "faq-item", 3, "click"], [1, "faq-q"], [1, "faq-a"], [1, "fas", "fa-check-circle"], [3, "ngSubmit"], [1, "form-row"], [1, "form-group"], ["type", "text", "name", "name", "placeholder", "Tu nombre", "required", "", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "email", "placeholder", "tu@email.com", "required", "", 3, "ngModelChange", "ngModel"], ["name", "subject", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "curso"], ["value", "pago"], ["value", "tecnico"], ["value", "otro"], ["name", "message", "rows", "5", "placeholder", "Escribe tu mensaje...", "required", "", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn-send", 3, "disabled"], [1, "fas", "fa-spinner", "fa-spin"]], template: function ContactComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
        \u0275\u0275text(4, "Contacto");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1");
        \u0275\u0275text(6, "\xBFTienes preguntas? ");
        \u0275\u0275elementStart(7, "span", 4);
        \u0275\u0275text(8, "Estamos aqu\xED");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10, "Nuestro equipo responde en menos de 24 horas");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 5)(12, "div", 6)(13, "div", 7)(14, "h2");
        \u0275\u0275text(15, "Informaci\xF3n de Contacto");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 8);
        \u0275\u0275repeaterCreate(17, ContactComponent_For_18_Template, 8, 4, "div", 9, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 10)(20, "h3");
        \u0275\u0275text(21, "Preguntas Frecuentes");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(22, ContactComponent_For_23_Template, 5, 6, "div", 11, _forTrack1);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 12)(25, "h2");
        \u0275\u0275text(26, "Env\xEDanos un mensaje");
        \u0275\u0275elementEnd();
        \u0275\u0275template(27, ContactComponent_Conditional_27_Template, 6, 0, "div", 13)(28, ContactComponent_Conditional_28_Template, 31, 6);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(17);
        \u0275\u0275repeater(ctx.contactItems);
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.faqs);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(27, ctx.sent() ? 27 : 28);
      }
    }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ["\n\n.contact-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.contact-hero[_ngcontent-%COMP%] {\n  padding: 7rem 0 3rem;\n  text-align: center;\n  background:\n    radial-gradient(\n      ellipse at top,\n      rgba(6, 182, 212, 0.1) 0%,\n      transparent 60%);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.section-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(6, 182, 212, 0.15);\n  border: 1px solid rgba(6, 182, 212, 0.3);\n  color: #67e8f9;\n  padding: 0.35rem 1rem;\n  border-radius: 100px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.contact-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 900;\n  color: white;\n  margin-bottom: 0.75rem;\n}\n.contact-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n}\n.gradient-text[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6,\n      #06b6d4);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n.contact-body[_ngcontent-%COMP%] {\n  padding: 3rem 1.5rem 5rem;\n}\n.contact-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 3rem;\n}\n.contact-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .contact-form-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.4rem;\n  font-weight: 800;\n  margin-bottom: 1.5rem;\n}\n.contact-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n  margin-bottom: 2.5rem;\n}\n.contact-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: flex-start;\n}\n.ci-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.2);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #a5b4fc;\n  flex-shrink: 0;\n}\n.contact-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  font-size: 0.875rem;\n  margin-bottom: 0.25rem;\n}\n.contact-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.875rem;\n  margin: 0;\n}\n.faq-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.1rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n}\n.faq-item[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 12px;\n  padding: 1rem 1.25rem;\n  cursor: pointer;\n  margin-bottom: 0.5rem;\n  transition: all 0.2s;\n}\n.faq-item.open[_ngcontent-%COMP%] {\n  border-color: rgba(99, 102, 241, 0.3);\n}\n.faq-q[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  color: rgba(255, 255, 255, 0.85);\n  font-size: 0.875rem;\n  font-weight: 500;\n}\n.faq-q[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.4);\n  font-size: 0.75rem;\n}\n.faq-a[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.85rem;\n  margin-top: 0.75rem;\n  line-height: 1.6;\n}\n.contact-form-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 20px;\n  padding: 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n.form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.85rem;\n  font-weight: 500;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 10px;\n  padding: 0.75rem 1rem;\n  color: white;\n  font-size: 0.875rem;\n  outline: none;\n  transition: border-color 0.2s;\n  font-family: inherit;\n  resize: vertical;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  border-color: rgba(99, 102, 241, 0.5);\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.25);\n}\n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {\n  background: #1a1a3e;\n  color: white;\n}\n.btn-send[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 0.925rem;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 1rem;\n  cursor: pointer;\n  transition: all 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.btn-send[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.success-msg[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.success-msg[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  color: #10b981;\n}\n.success-msg[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.25rem;\n  margin: 0;\n}\n.success-msg[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .contact-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=contact.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContactComponent, { className: "ContactComponent", filePath: "src\\app\\features\\contact\\contact.component.ts", lineNumber: 135 });
})();
export {
  ContactComponent
};
//# sourceMappingURL=chunk-SXOYB3ZX.js.map
