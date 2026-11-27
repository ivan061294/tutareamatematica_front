import {
  AuthService
} from "./chunk-VRLSNVYE.js";
import "./chunk-4ZV2UMLE.js";
import {
  Router,
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-CJV2N3PH.js";
import {
  CommonModule,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-R7QVGOXT.js";

// src/app/features/auth/register/register.component.ts
function RegisterComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error(), "");
  }
}
function RegisterComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
    this.firstName = "";
    this.lastName = "";
    this.email = "";
    this.password = "";
    this.acceptTerms = false;
    this.loading = signal(false);
    this.error = signal("");
    this.showPass = signal(false);
  }
  onSubmit() {
    if (!this.firstName || !this.email || !this.password)
      return;
    this.loading.set(true);
    this.error.set("");
    this.authService.register({ email: this.email, password: this.password, firstName: this.firstName, lastName: this.lastName }).subscribe({
      next: () => this.router.navigate(["/dashboard"]),
      error: (e) => {
        this.error.set(e.error?.message || "Error al crear la cuenta");
        this.loading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(t) {
      return new (t || _RegisterComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 46, vars: 11, consts: [[1, "auth-form"], [1, "alert-error"], [3, "ngSubmit"], [1, "name-row"], [1, "form-group"], ["type", "text", "name", "firstName", "placeholder", "Juan", "required", "", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "lastName", "placeholder", "Garc\xEDa", "required", "", 3, "ngModelChange", "ngModel"], [1, "input-wrap"], [1, "fas", "fa-envelope"], ["type", "email", "name", "email", "placeholder", "tu@email.com", "required", "", 3, "ngModelChange", "ngModel"], [1, "fas", "fa-lock"], ["name", "password", "placeholder", "M\xEDnimo 8 caracteres", "required", "", "minlength", "8", 3, "ngModelChange", "type", "ngModel"], ["type", "button", 1, "toggle-pass", 3, "click"], [1, "terms"], [1, "checkbox-label"], ["type", "checkbox", "name", "terms", 3, "ngModelChange", "ngModel"], ["href", "#"], ["type", "submit", 1, "btn-auth", 3, "disabled"], [1, "fas", "fa-spinner", "fa-spin"], [1, "auth-link"], ["routerLink", "/auth/login"], [1, "fas", "fa-exclamation-circle"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1");
        \u0275\u0275text(2, "Crea tu cuenta gratis");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4, "\xDAnete a +15,000 estudiantes que aprenden con MathPro");
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, RegisterComponent_Conditional_5_Template, 3, 1, "div", 1);
        \u0275\u0275elementStart(6, "form", 2);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "div", 3)(8, "div", 4)(9, "label");
        \u0275\u0275text(10, "Nombre");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "input", 5);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_11_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.firstName, $event) || (ctx.firstName = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 4)(13, "label");
        \u0275\u0275text(14, "Apellido");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "input", 6);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_15_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.lastName, $event) || (ctx.lastName = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "div", 4)(17, "label");
        \u0275\u0275text(18, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 7);
        \u0275\u0275element(20, "i", 8);
        \u0275\u0275elementStart(21, "input", 9);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_21_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "div", 4)(23, "label");
        \u0275\u0275text(24, "Contrase\xF1a");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 7);
        \u0275\u0275element(26, "i", 10);
        \u0275\u0275elementStart(27, "input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_27_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "button", 12);
        \u0275\u0275listener("click", function RegisterComponent_Template_button_click_28_listener() {
          return ctx.showPass.set(!ctx.showPass());
        });
        \u0275\u0275element(29, "i");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(30, "div", 13)(31, "label", 14)(32, "input", 15);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_32_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.acceptTerms, $event) || (ctx.acceptTerms = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275text(33, " Acepto los ");
        \u0275\u0275elementStart(34, "a", 16);
        \u0275\u0275text(35, "T\xE9rminos de Uso");
        \u0275\u0275elementEnd();
        \u0275\u0275text(36, " y ");
        \u0275\u0275elementStart(37, "a", 16);
        \u0275\u0275text(38, "Pol\xEDtica de Privacidad");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(39, "button", 17);
        \u0275\u0275template(40, RegisterComponent_Conditional_40_Template, 1, 0, "i", 18);
        \u0275\u0275text(41, " Crear Cuenta Gratis ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(42, "p", 19);
        \u0275\u0275text(43, " \xBFYa tienes cuenta? ");
        \u0275\u0275elementStart(44, "a", 20);
        \u0275\u0275text(45, "Iniciar sesi\xF3n");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275conditional(5, ctx.error() ? 5 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("ngModel", ctx.firstName);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.lastName);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("ngModel", ctx.email);
        \u0275\u0275advance(6);
        \u0275\u0275property("type", ctx.showPass() ? "text" : "password");
        \u0275\u0275twoWayProperty("ngModel", ctx.password);
        \u0275\u0275advance(2);
        \u0275\u0275classMap(ctx.showPass() ? "fas fa-eye-slash" : "fas fa-eye");
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.acceptTerms);
        \u0275\u0275advance(7);
        \u0275\u0275property("disabled", ctx.loading() || !ctx.acceptTerms);
        \u0275\u0275advance();
        \u0275\u0275conditional(40, ctx.loading() ? 40 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, NgModel, NgForm, RouterLink], styles: ["\n\n.auth-form[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 420px;\n  display: flex;\n  flex-direction: column;\n  gap: 1.15rem;\n}\n.auth-form[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.65rem;\n  font-weight: 800;\n  color: white;\n  margin: 0;\n}\n.auth-form[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.875rem;\n  margin: 0;\n}\n.alert-error[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #fca5a5;\n  padding: 0.875rem 1rem;\n  border-radius: 10px;\n  font-size: 0.875rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.name-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n}\n.form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.85rem;\n  font-weight: 500;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 10px;\n  padding: 0.8rem 1rem;\n  color: white;\n  font-size: 0.875rem;\n  outline: none;\n  transition: border-color 0.2s;\n  width: 100%;\n  box-sizing: border-box;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: rgba(99, 102, 241, 0.6);\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.25);\n}\n.input-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.input-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:first-child {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: rgba(255, 255, 255, 0.3);\n  font-size: 0.875rem;\n}\n.input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding-left: 2.75rem !important;\n}\n.toggle-pass[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.875rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: rgba(255, 255, 255, 0.3);\n  cursor: pointer;\n}\n.terms[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n}\n.checkbox-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.5rem;\n  color: rgba(255, 255, 255, 0.6);\n  cursor: pointer;\n  line-height: 1.5;\n}\n.checkbox-label[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n  text-decoration: none;\n}\n.btn-auth[_ngcontent-%COMP%] {\n  width: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 0.9rem;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  cursor: pointer;\n  transition: all 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.btn-auth[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.btn-auth[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.auth-link[_ngcontent-%COMP%] {\n  text-align: center;\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 0.875rem;\n}\n.auth-link[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n  text-decoration: none;\n  font-weight: 600;\n}\n/*# sourceMappingURL=register.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src\\app\\features\\auth\\register\\register.component.ts", lineNumber: 94 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-TLQR3WAY.js.map
