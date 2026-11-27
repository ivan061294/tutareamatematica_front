import {
  AuthService
} from "./chunk-VRLSNVYE.js";
import "./chunk-4ZV2UMLE.js";
import {
  Router,
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  DefaultValueAccessor,
  FormsModule,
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

// src/app/features/auth/login/login.component.ts
function LoginComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "i", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error(), "");
  }
}
function LoginComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 11);
  }
}
var LoginComponent = class _LoginComponent {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
    this.email = "";
    this.password = "";
    this.loading = signal(false);
    this.error = signal("");
    this.showPass = signal(false);
  }
  onSubmit() {
    if (!this.email || !this.password)
      return;
    this.loading.set(true);
    this.error.set("");
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(["/dashboard"]),
      error: (e) => {
        this.error.set(e.error?.message || "Credenciales inv\xE1lidas");
        this.loading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(t) {
      return new (t || _LoginComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 28, vars: 8, consts: [[1, "auth-form"], [1, "alert-error"], [3, "ngSubmit"], [1, "form-group"], [1, "input-wrap"], [1, "fas", "fa-envelope"], ["type", "email", "name", "email", "placeholder", "tu@email.com", "required", "", 3, "ngModelChange", "ngModel"], [1, "fas", "fa-lock"], ["name", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "required", "", 3, "ngModelChange", "type", "ngModel"], ["type", "button", 1, "toggle-pass", 3, "click"], ["type", "submit", 1, "btn-auth", 3, "disabled"], [1, "fas", "fa-spinner", "fa-spin"], [1, "auth-link"], ["routerLink", "/auth/registro"], [1, "fas", "fa-exclamation-circle"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1");
        \u0275\u0275text(2, "Bienvenido de nuevo");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4, "Ingresa a tu cuenta para continuar aprendiendo");
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, LoginComponent_Conditional_5_Template, 3, 1, "div", 1);
        \u0275\u0275elementStart(6, "form", 2);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "div", 3)(8, "label");
        \u0275\u0275text(9, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 4);
        \u0275\u0275element(11, "i", 5);
        \u0275\u0275elementStart(12, "input", 6);
        \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_12_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "div", 3)(14, "label");
        \u0275\u0275text(15, "Contrase\xF1a");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 4);
        \u0275\u0275element(17, "i", 7);
        \u0275\u0275elementStart(18, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_18_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "button", 9);
        \u0275\u0275listener("click", function LoginComponent_Template_button_click_19_listener() {
          return ctx.showPass.set(!ctx.showPass());
        });
        \u0275\u0275element(20, "i");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(21, "button", 10);
        \u0275\u0275template(22, LoginComponent_Conditional_22_Template, 1, 0, "i", 11);
        \u0275\u0275text(23, " Iniciar Sesi\xF3n ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "p", 12);
        \u0275\u0275text(25, " \xBFNo tienes cuenta? ");
        \u0275\u0275elementStart(26, "a", 13);
        \u0275\u0275text(27, "Reg\xEDstrate gratis");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275conditional(5, ctx.error() ? 5 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.email);
        \u0275\u0275advance(6);
        \u0275\u0275property("type", ctx.showPass() ? "text" : "password");
        \u0275\u0275twoWayProperty("ngModel", ctx.password);
        \u0275\u0275advance(2);
        \u0275\u0275classMap(ctx.showPass() ? "fas fa-eye-slash" : "fas fa-eye");
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275conditional(22, ctx.loading() ? 22 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, RouterLink], styles: ["\n\n.auth-form[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 400px;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.auth-form[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 800;\n  color: white;\n  margin: 0;\n}\n.auth-form[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.alert-error[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #fca5a5;\n  padding: 0.875rem 1rem;\n  border-radius: 10px;\n  font-size: 0.875rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.875rem;\n  font-weight: 500;\n}\n.input-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.input-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:first-child {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: rgba(255, 255, 255, 0.3);\n  font-size: 0.9rem;\n}\n.input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 10px;\n  padding: 0.875rem 3rem 0.875rem 2.75rem;\n  color: white;\n  font-size: 0.9rem;\n  outline: none;\n  transition: border-color 0.2s;\n  box-sizing: border-box;\n}\n.input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: rgba(99, 102, 241, 0.6);\n}\n.input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.25);\n}\n.toggle-pass[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.875rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: rgba(255, 255, 255, 0.3);\n  cursor: pointer;\n  padding: 0.25rem;\n}\n.btn-auth[_ngcontent-%COMP%] {\n  width: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 0.925rem;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 1rem;\n  cursor: pointer;\n  transition: all 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.btn-auth[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.btn-auth[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.auth-link[_ngcontent-%COMP%] {\n  text-align: center;\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 0.875rem;\n}\n.auth-link[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n  text-decoration: none;\n  font-weight: 600;\n}\n/*# sourceMappingURL=login.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src\\app\\features\\auth\\login\\login.component.ts", lineNumber: 71 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-SBBYGM5H.js.map
