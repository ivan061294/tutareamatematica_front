import {
  AuthService
} from "./chunk-VRLSNVYE.js";
import "./chunk-4ZV2UMLE.js";
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-YLD4XUHZ.js";
import {
  CommonModule,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-R7QVGOXT.js";

// src/app/shared/navbar/navbar.component.ts
var _c0 = () => ({ exact: true });
function NavbarComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275element(1, "i", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 16);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_26_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.auth.logout());
    });
    \u0275\u0275text(4, "Salir");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_1_0 = ctx_r1.auth.user()) == null ? null : tmp_1_0.firstName, " ");
  }
}
function NavbarComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 17);
    \u0275\u0275text(1, "Iniciar Sesi\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 18);
    \u0275\u0275text(3, "Empezar Gratis");
    \u0275\u0275elementEnd();
  }
}
var NavbarComponent = class _NavbarComponent {
  constructor(auth) {
    this.auth = auth;
    this.isScrolled = signal(false);
    this.menuOpen = signal(false);
  }
  onScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }
  static {
    this.\u0275fac = function NavbarComponent_Factory(t) {
      return new (t || _NavbarComponent)(\u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavbarComponent, selectors: [["app-navbar"]], hostBindings: function NavbarComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("scroll", function NavbarComponent_scroll_HostBindingHandler() {
          return ctx.onScroll();
        }, false, \u0275\u0275resolveWindow);
      }
    }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 32, vars: 7, consts: [[1, "navbar"], [1, "nav-container"], ["routerLink", "/", 1, "nav-logo"], [1, "logo-icon"], [1, "logo-text"], [1, "logo-accent"], [1, "nav-links"], ["routerLink", "/", "routerLinkActive", "active", 3, "routerLinkActiveOptions"], ["routerLink", "/cursos", "routerLinkActive", "active"], ["routerLink", "/ejercicios", "routerLinkActive", "active"], ["routerLink", "/videos", "routerLinkActive", "active"], ["routerLink", "/contacto", "routerLinkActive", "active"], [1, "nav-actions"], [1, "menu-toggle", 3, "click"], ["routerLink", "/dashboard", 1, "btn-ghost"], [1, "fas", "fa-user-circle"], [1, "btn-outline", 3, "click"], ["routerLink", "/auth/login", 1, "btn-ghost"], ["routerLink", "/auth/registro", 1, "btn-primary"]], template: function NavbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
        \u0275\u0275text(4, "\u2211");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 4);
        \u0275\u0275text(6, "Math");
        \u0275\u0275elementStart(7, "span", 5);
        \u0275\u0275text(8, "Pro");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "ul", 6)(10, "li")(11, "a", 7);
        \u0275\u0275text(12, "Inicio");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "li")(14, "a", 8);
        \u0275\u0275text(15, "Cursos");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "li")(17, "a", 9);
        \u0275\u0275text(18, "Ejercicios");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "li")(20, "a", 10);
        \u0275\u0275text(21, "Videos");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "li")(23, "a", 11);
        \u0275\u0275text(24, "Contacto");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(25, "div", 12);
        \u0275\u0275template(26, NavbarComponent_Conditional_26_Template, 5, 1)(27, NavbarComponent_Conditional_27_Template, 4, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "button", 13);
        \u0275\u0275listener("click", function NavbarComponent_Template_button_click_28_listener() {
          return ctx.menuOpen.set(!ctx.menuOpen());
        });
        \u0275\u0275element(29, "span")(30, "span")(31, "span");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("scrolled", ctx.isScrolled());
        \u0275\u0275advance(9);
        \u0275\u0275classProp("open", ctx.menuOpen());
        \u0275\u0275advance(2);
        \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(6, _c0));
        \u0275\u0275advance(15);
        \u0275\u0275conditional(26, ctx.auth.isLoggedIn() ? 26 : 27);
      }
    }, dependencies: [RouterLink, RouterLinkActive, CommonModule], styles: ['\n\n.navbar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  background: rgba(10, 10, 30, 0.85);\n  -webkit-backdrop-filter: blur(20px);\n  backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  transition: all 0.3s ease;\n}\n.navbar.scrolled[_ngcontent-%COMP%] {\n  background: rgba(10, 10, 30, 0.98);\n  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);\n}\n.nav-container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n  height: 70px;\n  display: flex;\n  align-items: center;\n  gap: 2rem;\n}\n.nav-logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  text-decoration: none;\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: white;\n  font-family: "Space Grotesk", sans-serif;\n}\n.logo-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  background: var(--gradient);\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.2rem;\n}\n.logo-accent[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.nav-links[_ngcontent-%COMP%] {\n  display: flex;\n  list-style: none;\n  gap: 0.25rem;\n  margin: 0;\n  padding: 0;\n  flex: 1;\n  justify-content: center;\n}\n.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.75);\n  text-decoration: none;\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: all 0.2s;\n}\n.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  color: white;\n  background: rgba(255, 255, 255, 0.08);\n}\n.nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.nav-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.btn-ghost[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.8);\n  text-decoration: none;\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  transition: all 0.2s;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.btn-ghost[_ngcontent-%COMP%]:hover {\n  color: white;\n  background: rgba(255, 255, 255, 0.08);\n}\n.btn-outline[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  color: white;\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 0.85rem;\n  transition: all 0.2s;\n}\n.btn-outline[_ngcontent-%COMP%]:hover {\n  border-color: white;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--gradient);\n  color: white;\n  text-decoration: none;\n  padding: 0.6rem 1.25rem;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  transition: all 0.2s;\n  white-space: nowrap;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.menu-toggle[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  gap: 5px;\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0.5rem;\n}\n.menu-toggle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  width: 24px;\n  height: 2px;\n  background: white;\n  border-radius: 2px;\n  transition: all 0.3s;\n}\n@media (max-width: 768px) {\n  .nav-links[_ngcontent-%COMP%] {\n    display: none;\n    position: fixed;\n    top: 70px;\n    left: 0;\n    right: 0;\n    flex-direction: column;\n    background: rgba(10, 10, 30, 0.98);\n    padding: 1rem;\n    gap: 0;\n    justify-content: flex-start;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  }\n  .nav-links.open[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    padding: 1rem;\n    border-radius: 0;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.05);\n  }\n  .nav-actions[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .menu-toggle[_ngcontent-%COMP%] {\n    display: flex;\n    margin-left: auto;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavbarComponent, { className: "NavbarComponent", filePath: "src\\app\\shared\\navbar\\navbar.component.ts", lineNumber: 124 });
})();

// src/app/shared/footer/footer.component.ts
var FooterComponent = class _FooterComponent {
  constructor() {
    this.year = (/* @__PURE__ */ new Date()).getFullYear();
  }
  static {
    this.\u0275fac = function FooterComponent_Factory(t) {
      return new (t || _FooterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FooterComponent, selectors: [["app-footer"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 88, vars: 1, consts: [[1, "footer"], [1, "footer-container"], [1, "footer-grid"], [1, "footer-brand"], [1, "logo"], [1, "logo-icon"], [1, "accent"], [1, "social-links"], ["href", "#", "aria-label", "YouTube"], [1, "fab", "fa-youtube"], ["href", "#", "aria-label", "Instagram"], [1, "fab", "fa-instagram"], ["href", "#", "aria-label", "Twitter"], [1, "fab", "fa-twitter"], ["href", "#", "aria-label", "Facebook"], [1, "fab", "fa-facebook"], [1, "footer-col"], ["routerLink", "/cursos"], ["routerLink", "/ejercicios"], ["routerLink", "/videos"], ["routerLink", "/dashboard"], ["routerLink", "/auth/registro"], ["routerLink", "/contacto"], ["href", "#"], [1, "newsletter"], [1, "newsletter-form"], ["type", "email", "placeholder", "Tu email..."], [1, "footer-bottom"], [1, "payment-badges"], [1, "fab", "fa-cc-stripe"], [1, "fab", "fa-cc-visa"], [1, "fab", "fa-cc-mastercard"], [1, "fab", "fa-cc-paypal"]], template: function FooterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "span", 5);
        \u0275\u0275text(6, "\u2211");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "span");
        \u0275\u0275text(8, "Math");
        \u0275\u0275elementStart(9, "span", 6);
        \u0275\u0275text(10, "Pro");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "p");
        \u0275\u0275text(12, "La plataforma m\xE1s completa para aprender matem\xE1ticas. Domina \xE1lgebra, c\xE1lculo, geometr\xEDa y m\xE1s con +500 ejercicios resueltos.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 7)(14, "a", 8);
        \u0275\u0275element(15, "i", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "a", 10);
        \u0275\u0275element(17, "i", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "a", 12);
        \u0275\u0275element(19, "i", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "a", 14);
        \u0275\u0275element(21, "i", 15);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "div", 16)(23, "h4");
        \u0275\u0275text(24, "Cursos");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "ul")(26, "li")(27, "a", 17);
        \u0275\u0275text(28, "\xC1lgebra");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "li")(30, "a", 17);
        \u0275\u0275text(31, "C\xE1lculo");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "li")(33, "a", 17);
        \u0275\u0275text(34, "Geometr\xEDa");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(35, "li")(36, "a", 17);
        \u0275\u0275text(37, "Estad\xEDstica");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "li")(39, "a", 17);
        \u0275\u0275text(40, "Trigonometr\xEDa");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(41, "div", 16)(42, "h4");
        \u0275\u0275text(43, "Plataforma");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "ul")(45, "li")(46, "a", 18);
        \u0275\u0275text(47, "Ejercicios");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(48, "li")(49, "a", 19);
        \u0275\u0275text(50, "Videos HD");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "li")(52, "a", 20);
        \u0275\u0275text(53, "Mi Cuenta");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(54, "li")(55, "a", 21);
        \u0275\u0275text(56, "Registrarse");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(57, "div", 16)(58, "h4");
        \u0275\u0275text(59, "Soporte");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(60, "ul")(61, "li")(62, "a", 22);
        \u0275\u0275text(63, "Contacto");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(64, "li")(65, "a", 23);
        \u0275\u0275text(66, "Preguntas Frecuentes");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(67, "li")(68, "a", 23);
        \u0275\u0275text(69, "Pol\xEDtica de Privacidad");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(70, "li")(71, "a", 23);
        \u0275\u0275text(72, "T\xE9rminos de Uso");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(73, "div", 24)(74, "h5");
        \u0275\u0275text(75, "Newsletter");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(76, "div", 25);
        \u0275\u0275element(77, "input", 26);
        \u0275\u0275elementStart(78, "button");
        \u0275\u0275text(79, "\u2192");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(80, "div", 27)(81, "p");
        \u0275\u0275text(82);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(83, "div", 28);
        \u0275\u0275element(84, "i", 29)(85, "i", 30)(86, "i", 31)(87, "i", 32);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(82);
        \u0275\u0275textInterpolate1("\xA9 ", ctx.year, " MathPro \u2013 Plataforma Educativa de Matem\xE1ticas. Todos los derechos reservados.");
      }
    }, dependencies: [RouterLink], styles: ['\n\n.footer[_ngcontent-%COMP%] {\n  background: #050510;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n  padding: 4rem 0 2rem;\n  color: rgba(255, 255, 255, 0.7);\n}\n.footer-container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.footer-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr 1.5fr;\n  gap: 3rem;\n  margin-bottom: 3rem;\n}\n.footer-brand[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: white;\n  font-family: "Space Grotesk", sans-serif;\n  margin-bottom: 1rem;\n}\n.logo-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: var(--gradient);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n}\n.accent[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.footer-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  line-height: 1.7;\n  margin-bottom: 1.5rem;\n}\n.social-links[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n}\n.social-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  background: rgba(255, 255, 255, 0.06);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgba(255, 255, 255, 0.6);\n  text-decoration: none;\n  transition: all 0.2s;\n}\n.social-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: var(--gradient);\n  color: white;\n}\n.footer-col[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: 700;\n  margin-bottom: 1.25rem;\n  font-size: 0.95rem;\n}\n.footer-col[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n.footer-col[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  text-decoration: none;\n  font-size: 0.875rem;\n  transition: color 0.2s;\n}\n.footer-col[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--accent);\n}\n.newsletter[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  color: white;\n  margin-top: 1.5rem;\n  margin-bottom: 0.75rem;\n  font-size: 0.875rem;\n}\n.newsletter-form[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0;\n}\n.newsletter-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-right: none;\n  border-radius: 8px 0 0 8px;\n  padding: 0.5rem 0.75rem;\n  color: white;\n  font-size: 0.8rem;\n  outline: none;\n}\n.newsletter-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.3);\n}\n.newsletter-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--gradient);\n  border: none;\n  border-radius: 0 8px 8px 0;\n  color: white;\n  padding: 0.5rem 0.75rem;\n  cursor: pointer;\n  font-size: 1rem;\n}\n.footer-bottom[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n  padding-top: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.4);\n}\n.payment-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  font-size: 1.8rem;\n  color: rgba(255, 255, 255, 0.3);\n}\n@media (max-width: 768px) {\n  .footer-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .footer-brand[_ngcontent-%COMP%] {\n    grid-column: 1 / -1;\n  }\n}\n@media (max-width: 480px) {\n  .footer-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .footer-bottom[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n}\n/*# sourceMappingURL=footer.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "src\\app\\shared\\footer\\footer.component.ts", lineNumber: 139 });
})();

// src/app/shared/layout/layout.component.ts
var LayoutComponent = class _LayoutComponent {
  static {
    this.\u0275fac = function LayoutComponent_Factory(t) {
      return new (t || _LayoutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LayoutComponent, selectors: [["app-layout"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 0, consts: [[1, "main-content"]], template: function LayoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-navbar");
        \u0275\u0275elementStart(1, "main", 0);
        \u0275\u0275element(2, "router-outlet");
        \u0275\u0275elementEnd();
        \u0275\u0275element(3, "app-footer");
      }
    }, dependencies: [RouterOutlet, NavbarComponent, FooterComponent], styles: ["\n\n.main-content[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 70px);\n}\n/*# sourceMappingURL=layout.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LayoutComponent, { className: "LayoutComponent", filePath: "src\\app\\shared\\layout\\layout.component.ts", lineNumber: 21 });
})();
export {
  LayoutComponent
};
//# sourceMappingURL=chunk-LRSBQV65.js.map
