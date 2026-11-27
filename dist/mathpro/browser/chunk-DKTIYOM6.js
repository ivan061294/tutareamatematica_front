import {
  PaymentsService
} from "./chunk-2YJMSAZC.js";
import {
  CoursesService
} from "./chunk-ZLJFVK2N.js";
import {
  AuthService
} from "./chunk-VRLSNVYE.js";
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
  ɵɵclassMap,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-R7QVGOXT.js";

// src/app/features/courses/course-detail/course-detail.component.ts
var _c0 = () => [1, 2, 3, 4, 5];
function CourseDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "div", 1);
    \u0275\u0275elementEnd();
  }
}
function CourseDetailComponent_Conditional_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275element(1, "i", 45);
    \u0275\u0275text(2, " Popular");
    \u0275\u0275elementEnd();
  }
}
function CourseDetailComponent_Conditional_1_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 46);
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("filled", s_r1 <= (ctx_r1.course().rating || 5));
  }
}
function CourseDetailComponent_Conditional_1_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 22);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.course().thumbnailUrl, \u0275\u0275sanitizeUrl)("alt", ctx_r1.course().title);
  }
}
function CourseDetailComponent_Conditional_1_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275element(1, "i", 48);
    \u0275\u0275elementEnd();
  }
}
function CourseDetailComponent_Conditional_1_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 50);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("$", ctx_r1.course().originalPrice, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", ctx_r1.discount(), "%");
  }
}
function CourseDetailComponent_Conditional_1_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275element(1, "i", 52);
    \u0275\u0275text(2, " Ya est\xE1s inscrito ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 53);
    \u0275\u0275text(4, "Ir al Curso");
    \u0275\u0275elementEnd();
  }
}
function CourseDetailComponent_Conditional_1_Conditional_48_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 55);
  }
}
function CourseDetailComponent_Conditional_1_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function CourseDetailComponent_Conditional_1_Conditional_48_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.buyCourse());
    });
    \u0275\u0275template(1, CourseDetailComponent_Conditional_1_Conditional_48_Conditional_1_Template, 1, 0, "i", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.processing());
    \u0275\u0275advance();
    \u0275\u0275conditional(1, ctx_r1.processing() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.course().price === 0 ? "Inscribirse Gratis" : "Comprar Curso", " ");
  }
}
function CourseDetailComponent_Conditional_1_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.course().price === 0 ? "Inscribirse Gratis" : "Comprar Curso", " ");
  }
}
function CourseDetailComponent_Conditional_1_For_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 57);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4);
  }
}
function CourseDetailComponent_Conditional_1_For_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const topic_r5 = ctx.$implicit;
    const i_r6 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r6 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(topic_r5);
  }
}
function CourseDetailComponent_Conditional_1_For_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const req_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(req_r7);
  }
}
function CourseDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "a", 7);
    \u0275\u0275text(6, "Cursos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 8)(12, "span", 9);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, CourseDetailComponent_Conditional_1_Conditional_14_Template, 3, 0, "span", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "h1");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 11);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 12)(20, "div", 13)(21, "span", 14);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 15);
    \u0275\u0275repeaterCreate(24, CourseDetailComponent_Conditional_1_For_25_Template, 1, 2, "i", 16, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "span", 17);
    \u0275\u0275text(29, "|");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275element(31, "i", 18);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 17);
    \u0275\u0275text(34, "|");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275element(36, "i", 19);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 20)(39, "div", 21);
    \u0275\u0275template(40, CourseDetailComponent_Conditional_1_Conditional_40_Template, 1, 2, "img", 22)(41, CourseDetailComponent_Conditional_1_Conditional_41_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 23)(43, "div", 24)(44, "span", 25);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275template(46, CourseDetailComponent_Conditional_1_Conditional_46_Template, 4, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(47, CourseDetailComponent_Conditional_1_Conditional_47_Template, 5, 0)(48, CourseDetailComponent_Conditional_1_Conditional_48_Template, 3, 3)(49, CourseDetailComponent_Conditional_1_Conditional_49_Template, 2, 1);
    \u0275\u0275elementStart(50, "div", 26);
    \u0275\u0275element(51, "i", 27);
    \u0275\u0275text(52, " Garant\xEDa de devoluci\xF3n 30 d\xEDas ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 28)(54, "h4");
    \u0275\u0275text(55, "Este curso incluye:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 29);
    \u0275\u0275element(57, "i", 30);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 29);
    \u0275\u0275element(60, "i", 31);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "div", 29);
    \u0275\u0275element(63, "i", 32);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 29);
    \u0275\u0275element(66, "i", 33);
    \u0275\u0275text(67, " Acceso de por vida");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "div", 29);
    \u0275\u0275element(69, "i", 34);
    \u0275\u0275text(70, " Certificado digital");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "div", 29);
    \u0275\u0275element(72, "i", 35);
    \u0275\u0275text(73, " Acceso en m\xF3vil");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(74, "div", 36)(75, "div", 37)(76, "section", 38)(77, "h2");
    \u0275\u0275text(78, "Lo que aprender\xE1s");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "div", 39);
    \u0275\u0275repeaterCreate(80, CourseDetailComponent_Conditional_1_For_81_Template, 4, 1, "div", 40, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "section", 38)(83, "h2");
    \u0275\u0275text(84, "Descripci\xF3n del Curso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "p", 41);
    \u0275\u0275text(86);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(87, "section", 38)(88, "h2");
    \u0275\u0275text(89, "Temas del Curso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "div", 42);
    \u0275\u0275repeaterCreate(91, CourseDetailComponent_Conditional_1_For_92_Template, 5, 2, "div", 43, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "section", 38)(94, "h2");
    \u0275\u0275text(95, "Requisitos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "ul", 44);
    \u0275\u0275repeaterCreate(97, CourseDetailComponent_Conditional_1_For_98_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r1.categoryLabel(ctx_r1.course().category));
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r1.course().level);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.levelLabel(ctx_r1.course().level));
    \u0275\u0275advance();
    \u0275\u0275conditional(14, ctx_r1.course().isFeatured ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.course().title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.course().shortDescription);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((ctx_r1.course().rating || 4.9).toFixed(1));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(19, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("(", ctx_r1.course().reviewCount || 0, " rese\xF1as)");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.course().studentCount || 0, " estudiantes");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.course().instructorName, "");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(40, ctx_r1.course().thumbnailUrl ? 40 : 41);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.course().price === 0 ? "Gratis" : "$" + ctx_r1.course().price);
    \u0275\u0275advance();
    \u0275\u0275conditional(46, ctx_r1.course().originalPrice > ctx_r1.course().price ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(47, ctx_r1.auth.isLoggedIn() && ctx_r1.auth.isEnrolled(ctx_r1.course().id) ? 47 : ctx_r1.auth.isLoggedIn() ? 48 : 49);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", ctx_r1.course().totalVideos || 0, " videos HD");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.course().totalHours || 0, " horas de contenido");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.course().totalExercises || 0, " ejercicios");
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r1.course().whatYouLearn);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.course().description);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.course().topics);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.course().requirements);
  }
}
var CourseDetailComponent = class _CourseDetailComponent {
  constructor(route, coursesService, paymentsService, auth) {
    this.route = route;
    this.coursesService = coursesService;
    this.paymentsService = paymentsService;
    this.auth = auth;
    this.course = signal(null);
    this.loading = signal(true);
    this.processing = signal(false);
  }
  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get("slug");
    this.coursesService.getBySlug(slug).subscribe({
      next: (c) => {
        this.course.set(c);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  buyCourse() {
    if (!this.course())
      return;
    this.processing.set(true);
    this.paymentsService.checkout(this.course().id);
  }
  discount() {
    const c = this.course();
    return Math.round((c.originalPrice - c.price) / c.originalPrice * 100);
  }
  levelLabel(l) {
    return { beginner: "B\xE1sico", intermediate: "Intermedio", advanced: "Avanzado" }[l] || l;
  }
  categoryLabel(c) {
    return { algebra: "\xC1lgebra", calculus: "C\xE1lculo", geometry: "Geometr\xEDa", statistics: "Estad\xEDstica", trigonometry: "Trigonometr\xEDa", arithmetic: "Aritm\xE9tica" }[c] || c;
  }
  static {
    this.\u0275fac = function CourseDetailComponent_Factory(t) {
      return new (t || _CourseDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(CoursesService), \u0275\u0275directiveInject(PaymentsService), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CourseDetailComponent, selectors: [["app-course-detail"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 1, consts: [[1, "loading-page"], [1, "spinner"], [1, "course-detail"], [1, "course-hero"], [1, "container", "hero-content"], [1, "course-info"], [1, "breadcrumb"], ["routerLink", "/cursos"], [1, "course-badges"], [1, "badge-level"], [1, "badge-hot"], [1, "course-short-desc"], [1, "course-meta-row"], [1, "meta-rating"], [1, "rating-num"], [1, "stars"], [1, "fas", "fa-star", 3, "filled"], [1, "meta-sep"], [1, "fas", "fa-user-graduate"], [1, "fas", "fa-user-tie"], [1, "purchase-card"], [1, "pc-thumb"], [1, "pc-thumb-img", 3, "src", "alt"], [1, "pc-body"], [1, "pc-price"], [1, "price-main"], [1, "pc-guarantee"], [1, "fas", "fa-shield-alt"], [1, "pc-includes"], [1, "include-item"], [1, "fas", "fa-video"], [1, "fas", "fa-clock"], [1, "fas", "fa-pencil-alt"], [1, "fas", "fa-infinity"], [1, "fas", "fa-certificate"], [1, "fas", "fa-mobile-alt"], [1, "container", "course-body"], [1, "course-main"], [1, "course-section"], [1, "learn-grid"], [1, "learn-item"], [1, "course-desc"], [1, "topics-list"], [1, "topic-item"], [1, "req-list"], [1, "fas", "fa-fire"], [1, "fas", "fa-star"], [1, "thumb-placeholder-big"], [1, "fas", "fa-calculator"], [1, "price-orig"], [1, "price-discount"], [1, "enrolled-badge"], [1, "fas", "fa-check-circle"], ["routerLink", "/dashboard", 1, "btn-enroll"], [1, "btn-enroll", 3, "click", "disabled"], [1, "fas", "fa-spinner", "fa-spin"], ["routerLink", "/auth/registro", 1, "btn-enroll"], [1, "fas", "fa-check"], [1, "topic-num"]], template: function CourseDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, CourseDetailComponent_Conditional_0_Template, 2, 0, "div", 0)(1, CourseDetailComponent_Conditional_1_Template, 99, 20);
      }
      if (rf & 2) {
        \u0275\u0275conditional(0, ctx.loading() ? 0 : ctx.course() ? 1 : -1);
      }
    }, dependencies: [CommonModule, RouterLink], styles: ['\n\n.loading-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border: 3px solid rgba(255, 255, 255, 0.1);\n  border-top-color: #6366f1;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.course-hero[_ngcontent-%COMP%] {\n  padding-top: 80px;\n  background:\n    radial-gradient(\n      ellipse at top left,\n      rgba(99, 102, 241, 0.12) 0%,\n      transparent 60%);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n  padding-bottom: 3rem;\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.hero-content[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 3rem;\n  align-items: start;\n  padding-top: 2rem;\n}\n.course-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  font-size: 0.875rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n  text-decoration: none;\n}\n.course-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.badge-level[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.75rem;\n  border-radius: 100px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.badge-level.beginner[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n}\n.badge-level.intermediate[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fcd34d;\n}\n.badge-level.advanced[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n}\n.badge-hot[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #fca5a5;\n  padding: 0.25rem 0.75rem;\n  border-radius: 100px;\n  font-size: 0.75rem;\n}\n.course-info[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 900;\n  color: white;\n  line-height: 1.2;\n  margin: 0;\n}\n.course-short-desc[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 1rem;\n  line-height: 1.6;\n  margin: 0;\n}\n.course-meta-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n  font-size: 0.875rem;\n  color: rgba(255, 255, 255, 0.6);\n}\n.meta-rating[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.rating-num[_ngcontent-%COMP%] {\n  color: #fbbf24;\n  font-weight: 700;\n}\n.stars[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n}\n.stars[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgba(255, 255, 255, 0.15);\n}\n.stars[_ngcontent-%COMP%]   i.filled[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.meta-sep[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.15);\n}\n.purchase-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 20px;\n  overflow: hidden;\n  position: sticky;\n  top: 90px;\n}\n.pc-thumb-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 200px;\n  object-fit: cover;\n  display: block;\n}\n.thumb-placeholder-big[_ngcontent-%COMP%] {\n  height: 200px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.4),\n      rgba(139, 92, 246, 0.3));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 4rem;\n  color: rgba(255, 255, 255, 0.4);\n}\n.pc-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.pc-price[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.price-main[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 900;\n  color: white;\n}\n.price-orig[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.3);\n  text-decoration: line-through;\n}\n.price-discount[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.btn-enroll[_ngcontent-%COMP%] {\n  width: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 1rem;\n  border-radius: 12px;\n  font-weight: 700;\n  font-size: 1rem;\n  cursor: pointer;\n  transition: all 0.2s;\n  text-align: center;\n  text-decoration: none;\n  display: block;\n}\n.btn-enroll[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n.btn-enroll[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: default;\n}\n.enrolled-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  color: #10b981;\n  font-weight: 600;\n}\n.pc-guarantee[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 0.8rem;\n  text-align: center;\n  justify-content: center;\n}\n.pc-includes[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.85rem;\n  margin-bottom: 0.75rem;\n}\n.include-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  color: rgba(255, 255, 255, 0.75);\n  font-size: 0.85rem;\n  padding: 0.3rem 0;\n}\n.include-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #6366f1;\n  width: 16px;\n}\n.course-body[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 3rem;\n  padding: 3rem 1.5rem 5rem;\n}\n.course-main[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 3rem;\n}\n.course-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.4rem;\n  font-weight: 800;\n  margin-bottom: 1.5rem;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  padding-bottom: 0.75rem;\n}\n.learn-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n}\n.learn-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.875rem;\n}\n.learn-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #10b981;\n  margin-top: 0.1rem;\n  flex-shrink: 0;\n}\n.course-desc[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  line-height: 1.8;\n  font-size: 0.95rem;\n}\n.topics-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.topic-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  border-radius: 12px;\n  padding: 0.875rem 1rem;\n}\n.topic-num[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: white;\n  flex-shrink: 0;\n}\n.topic-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.875rem;\n}\n.req-list[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n.req-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.875rem;\n  padding-left: 1.25rem;\n  position: relative;\n}\n.req-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: "\\2022";\n  position: absolute;\n  left: 0;\n  color: #6366f1;\n}\n@media (max-width: 900px) {\n  .hero-content[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .purchase-card[_ngcontent-%COMP%] {\n    position: static;\n  }\n  .learn-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=course-detail.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CourseDetailComponent, { className: "CourseDetailComponent", filePath: "src\\app\\features\\courses\\course-detail\\course-detail.component.ts", lineNumber: 80 });
})();
export {
  CourseDetailComponent
};
//# sourceMappingURL=chunk-DKTIYOM6.js.map
