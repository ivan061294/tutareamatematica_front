import {
  RouterLink,
  RouterOutlet
} from "./chunk-YLD4XUHZ.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-R7QVGOXT.js";

// src/app/features/auth/auth-layout/auth-layout.component.ts
var AuthLayoutComponent = class _AuthLayoutComponent {
  static {
    this.\u0275fac = function AuthLayoutComponent_Factory(t) {
      return new (t || _AuthLayoutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuthLayoutComponent, selectors: [["app-auth-layout"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 34, vars: 0, consts: [[1, "auth-wrapper"], [1, "auth-brand"], ["routerLink", "/", 1, "brand-logo"], [1, "logo-icon"], [1, "accent"], [1, "brand-content"], [1, "brand-features"], [1, "bf"], [1, "fas", "fa-check-circle"], [1, "brand-testimonial"], ["src", "https://ui-avatars.com/api/?name=Carlos+M&background=6366f1&color=fff", "alt", ""], [1, "auth-form-wrapper"]], template: function AuthLayoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
        \u0275\u0275text(4, "\u2211");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span");
        \u0275\u0275text(6, "Math");
        \u0275\u0275elementStart(7, "span", 4);
        \u0275\u0275text(8, "Pro");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "div", 5)(10, "h2");
        \u0275\u0275text(11, "Aprende matem\xE1ticas de manera efectiva");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "div", 6)(13, "div", 7);
        \u0275\u0275element(14, "i", 8);
        \u0275\u0275text(15, " +500 ejercicios resueltos");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 7);
        \u0275\u0275element(17, "i", 8);
        \u0275\u0275text(18, " Videos HD paso a paso");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 7);
        \u0275\u0275element(20, "i", 8);
        \u0275\u0275text(21, " Asistente IA 24/7");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 7);
        \u0275\u0275element(23, "i", 8);
        \u0275\u0275text(24, " Certificados digitales");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 9);
        \u0275\u0275element(26, "img", 10);
        \u0275\u0275elementStart(27, "div")(28, "p");
        \u0275\u0275text(29, '"Pas\xE9 de reprobar a ser de los mejores gracias a MathPro"');
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "strong");
        \u0275\u0275text(31, "Carlos M. \u2014 Ingenier\xEDa");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(32, "div", 11);
        \u0275\u0275element(33, "router-outlet");
        \u0275\u0275elementEnd()();
      }
    }, dependencies: [RouterOutlet, RouterLink], styles: ['\n\n.auth-wrapper[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n.auth-brand[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.2),\n      rgba(139, 92, 246, 0.15));\n  border-right: 1px solid rgba(255, 255, 255, 0.08);\n  padding: 2.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 3rem;\n}\n.brand-logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  text-decoration: none;\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: white;\n  font-family: "Space Grotesk", sans-serif;\n}\n.logo-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n}\n.accent[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n}\n.brand-content[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n  justify-content: center;\n}\n.brand-content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 800;\n  color: white;\n  line-height: 1.2;\n}\n.brand-features[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.bf[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  color: rgba(255, 255, 255, 0.8);\n}\n.bf[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.brand-testimonial[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 14px;\n  padding: 1.25rem;\n  margin-top: 1rem;\n}\n.brand-testimonial[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.brand-testimonial[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.875rem;\n  margin: 0 0 0.4rem;\n  line-height: 1.5;\n}\n.brand-testimonial[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n  font-size: 0.8rem;\n}\n.auth-form-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2.5rem;\n}\n@media (max-width: 768px) {\n  .auth-wrapper[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .auth-brand[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=auth-layout.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuthLayoutComponent, { className: "AuthLayoutComponent", filePath: "src\\app\\features\\auth\\auth-layout\\auth-layout.component.ts", lineNumber: 63 });
})();
export {
  AuthLayoutComponent
};
//# sourceMappingURL=chunk-2OCU6LEU.js.map
