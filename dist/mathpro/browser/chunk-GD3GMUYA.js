import {
  PaymentsService
} from "./chunk-2YJMSAZC.js";
import "./chunk-4ZV2UMLE.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  CommonModule,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-R7QVGOXT.js";

// src/app/features/checkout/checkout-success/checkout-success.component.ts
function CheckoutSuccessComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 2);
    \u0275\u0275elementStart(1, "h2");
    \u0275\u0275text(2, "Verificando tu pago...");
    \u0275\u0275elementEnd();
  }
}
function CheckoutSuccessComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h2");
    \u0275\u0275text(3, "\xA1Pago exitoso!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Tu inscripci\xF3n fue procesada correctamente. \xA1Ahora puedes acceder a tu curso!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 5)(7, "a", 6);
    \u0275\u0275text(8, "Ir a Mis Cursos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "a", 7);
    \u0275\u0275text(10, "Ver m\xE1s cursos");
    \u0275\u0275elementEnd()();
  }
}
function CheckoutSuccessComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "i", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h2");
    \u0275\u0275text(3, "Error en el pago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "No pudimos verificar tu pago. Contacta a soporte si el problema persiste.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 10);
    \u0275\u0275text(7, "Volver a cursos");
    \u0275\u0275elementEnd();
  }
}
var CheckoutSuccessComponent = class _CheckoutSuccessComponent {
  constructor(route, paymentsService) {
    this.route = route;
    this.paymentsService = paymentsService;
    this.verifying = signal(true);
    this.success = signal(false);
  }
  ngOnInit() {
    const sessionId = this.route.snapshot.queryParamMap.get("session_id");
    if (!sessionId) {
      this.verifying.set(false);
      return;
    }
    this.paymentsService.verifySession(sessionId).subscribe({
      next: (res) => {
        this.success.set(res.status === "paid");
        this.verifying.set(false);
      },
      error: () => this.verifying.set(false)
    });
  }
  static {
    this.\u0275fac = function CheckoutSuccessComponent_Factory(t) {
      return new (t || _CheckoutSuccessComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(PaymentsService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckoutSuccessComponent, selectors: [["app-checkout-success"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 1, consts: [[1, "success-page"], [1, "success-card"], [1, "spinner"], [1, "success-icon"], [1, "fas", "fa-check-circle"], [1, "success-actions"], ["routerLink", "/dashboard", 1, "btn-primary"], ["routerLink", "/cursos", 1, "btn-secondary"], [1, "error-icon"], [1, "fas", "fa-times-circle"], ["routerLink", "/cursos", 1, "btn-primary"]], template: function CheckoutSuccessComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275template(2, CheckoutSuccessComponent_Conditional_2_Template, 3, 0)(3, CheckoutSuccessComponent_Conditional_3_Template, 11, 0)(4, CheckoutSuccessComponent_Conditional_4_Template, 8, 0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(2, ctx.verifying() ? 2 : ctx.success() ? 3 : 4);
      }
    }, dependencies: [CommonModule, RouterLink], styles: ["\n\n.success-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n}\n.success-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 24px;\n  padding: 3rem;\n  max-width: 480px;\n  width: 100%;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  align-items: center;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border: 3px solid rgba(255, 255, 255, 0.1);\n  border-top-color: #6366f1;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.success-icon[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  color: #10b981;\n}\n.error-icon[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  color: #ef4444;\n}\nh2[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.75rem;\n  font-weight: 800;\n  margin: 0;\n}\np[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  line-height: 1.6;\n  margin: 0;\n}\n.success-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n  justify-content: center;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  text-decoration: none;\n  padding: 0.875rem 1.75rem;\n  border-radius: 12px;\n  font-weight: 700;\n  transition: all 0.2s;\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  color: white;\n  text-decoration: none;\n  padding: 0.875rem 1.75rem;\n  border-radius: 12px;\n  font-weight: 600;\n  transition: all 0.2s;\n}\n/*# sourceMappingURL=checkout-success.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckoutSuccessComponent, { className: "CheckoutSuccessComponent", filePath: "src\\app\\features\\checkout\\checkout-success\\checkout-success.component.ts", lineNumber: 49 });
})();
export {
  CheckoutSuccessComponent
};
//# sourceMappingURL=chunk-GD3GMUYA.js.map
