import {
  CoursesService
} from "./chunk-ZLJFVK2N.js";
import {
  AuthService
} from "./chunk-VRLSNVYE.js";
import "./chunk-4ZV2UMLE.js";
import {
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  CommonModule,
  __spreadProps,
  __spreadValues,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-R7QVGOXT.js";

// src/app/features/dashboard/dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.text;
var _forTrack1 = ($index, $item) => $item.id;
var _c0 = (a0) => ["/cursos", a0];
function DashboardComponent_Conditional_38_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 25);
    \u0275\u0275element(2, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 27)(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 28)(7, "div", 29);
    \u0275\u0275element(8, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "a", 31);
    \u0275\u0275text(12, " Continuar \u2192 ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const course_r1 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(course_r1.title);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", course_r1.progress, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", course_r1.progress, "%");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c0, course_r1.slug));
  }
}
function DashboardComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, DashboardComponent_Conditional_38_For_2_Template, 13, 7, "div", 24, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enrolledCourses());
  }
}
function DashboardComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "A\xFAn no tienes cursos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Explora nuestro cat\xE1logo y empieza a aprender hoy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 34);
    \u0275\u0275text(7, "Ver Cursos");
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 35);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classMap(a_r3.type);
    \u0275\u0275advance();
    \u0275\u0275classMap(a_r3.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(a_r3.text);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r3.time);
  }
}
var DashboardComponent = class _DashboardComponent {
  constructor(auth, coursesService) {
    this.auth = auth;
    this.coursesService = coursesService;
    this.enrolledCourses = signal([]);
    this.enrolledCount = signal(0);
    this.completedExercises = signal(0);
    this.streak = signal(7);
    this.overallProgress = signal(72);
    this.todayExercises = signal(6);
    this.videosWatched = signal(24);
    this.totalPoints = signal(1840);
    this.activity = signal([
      { type: "exercise", icon: "fas fa-pencil-alt", text: "Completaste 5 ejercicios de \xC1lgebra", time: "Hace 2h" },
      { type: "video", icon: "fas fa-play", text: "Viste: Derivadas parciales", time: "Hace 4h" },
      { type: "achievement", icon: "fas fa-trophy", text: "Logro desbloqueado: Racha 7 d\xEDas", time: "Ayer" },
      { type: "exercise", icon: "fas fa-pencil-alt", text: "Examen de Geometr\xEDa: 90%", time: "Ayer" }
    ]);
  }
  ngOnInit() {
    const enrolled = this.auth.user()?.enrolledCourses || [];
    this.enrolledCount.set(enrolled.length);
    if (enrolled.length) {
      enrolled.forEach((id) => {
        this.coursesService.getById(id).subscribe({
          next: (course) => {
            this.enrolledCourses.update((prev) => [...prev, __spreadProps(__spreadValues({}, course), { progress: Math.floor(Math.random() * 80) + 10 })]);
          }
        });
      });
    }
  }
  avatarUrl() {
    const u = this.auth.user();
    return `https://ui-avatars.com/api/?name=${u?.firstName}+${u?.lastName}&background=6366f1&color=fff`;
  }
  static {
    this.\u0275fac = function DashboardComponent_Factory(t) {
      return new (t || _DashboardComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(CoursesService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 72, vars: 12, consts: [[1, "dashboard-page"], [1, "dashboard-header"], [1, "container"], [1, "dh-content"], [1, "user-avatar"], [3, "src", "alt"], [1, "dh-quick-stats"], [1, "qs-item"], [1, "container", "dashboard-body"], [1, "dashboard-grid"], [1, "dash-section"], [1, "dash-section-header"], ["routerLink", "/cursos"], [1, "enrolled-courses"], [1, "dash-sidebar"], [1, "dash-widget"], [1, "activity-list"], [1, "activity-item"], [1, "progress-ring-wrapper"], [1, "progress-circle"], [1, "pct"], [1, "pct-label"], [1, "progress-details"], [1, "pd-item"], [1, "enrolled-card"], [1, "ec-thumb"], [1, "fas", "fa-calculator"], [1, "ec-info"], [1, "ec-progress"], [1, "ec-bar"], [1, "ec-fill"], [1, "btn-continue", 3, "routerLink"], [1, "empty-courses"], [1, "fas", "fa-book-open"], ["routerLink", "/cursos", 1, "btn-primary"], [1, "act-icon"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
        \u0275\u0275element(5, "img", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div")(7, "h1");
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10, "Contin\xFAa tu camino matem\xE1tico. Llevas ");
        \u0275\u0275elementStart(11, "strong");
        \u0275\u0275text(12);
        \u0275\u0275elementEnd();
        \u0275\u0275text(13, " de racha.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 6)(15, "div", 7)(16, "strong");
        \u0275\u0275text(17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "span");
        \u0275\u0275text(19, "Cursos");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 7)(21, "strong");
        \u0275\u0275text(22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "span");
        \u0275\u0275text(24, "Ejercicios");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 7)(26, "strong");
        \u0275\u0275text(27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "span");
        \u0275\u0275text(29, "D\xEDas racha");
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(30, "div", 8)(31, "div", 9)(32, "section", 10)(33, "div", 11)(34, "h2");
        \u0275\u0275text(35, "Mis Cursos");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "a", 12);
        \u0275\u0275text(37, "+ Agregar curso");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(38, DashboardComponent_Conditional_38_Template, 3, 0, "div", 13)(39, DashboardComponent_Conditional_39_Template, 8, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "aside", 14)(41, "div", 15)(42, "h3");
        \u0275\u0275text(43, "Actividad reciente");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "div", 16);
        \u0275\u0275repeaterCreate(45, DashboardComponent_For_46_Template, 8, 6, "div", 17, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "div", 15)(48, "h3");
        \u0275\u0275text(49, "Tu progreso");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "div", 18)(51, "div", 19)(52, "span", 20);
        \u0275\u0275text(53);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "span", 21);
        \u0275\u0275text(55, "Completado");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(56, "div", 22)(57, "div", 23)(58, "span");
        \u0275\u0275text(59, "Ejercicios hoy");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(60, "strong");
        \u0275\u0275text(61);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(62, "div", 23)(63, "span");
        \u0275\u0275text(64, "Videos vistos");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(65, "strong");
        \u0275\u0275text(66);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(67, "div", 23)(68, "span");
        \u0275\u0275text(69, "Puntos totales");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(70, "strong");
        \u0275\u0275text(71);
        \u0275\u0275elementEnd()()()()()()()();
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_2_0;
        \u0275\u0275advance(5);
        \u0275\u0275property("src", ctx.avatarUrl(), \u0275\u0275sanitizeUrl)("alt", (tmp_1_0 = ctx.auth.user()) == null ? null : tmp_1_0.firstName);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("\xA1Hola, ", (tmp_2_0 = ctx.auth.user()) == null ? null : tmp_2_0.firstName, "! \u{1F44B}");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1("", ctx.streak(), " d\xEDas");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.enrolledCount());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.completedExercises());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.streak());
        \u0275\u0275advance(11);
        \u0275\u0275conditional(38, ctx.enrolledCourses().length ? 38 : 39);
        \u0275\u0275advance(7);
        \u0275\u0275repeater(ctx.activity());
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("", ctx.overallProgress(), "%");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("", ctx.todayExercises(), "/10");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.videosWatched());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.totalPoints());
      }
    }, dependencies: [CommonModule, RouterLink], styles: ["\n\n.dashboard-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.dashboard-header[_ngcontent-%COMP%] {\n  padding: 5.5rem 0 2.5rem;\n  background:\n    radial-gradient(\n      ellipse at top,\n      rgba(99, 102, 241, 0.1) 0%,\n      transparent 60%);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.dh-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.5rem;\n  flex-wrap: wrap;\n}\n.user-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  border: 3px solid rgba(99, 102, 241, 0.4);\n}\n.dh-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 800;\n  color: white;\n  margin: 0 0 0.25rem;\n}\n.dh-content[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:nth-child(2)   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.dh-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n}\n.dh-quick-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n  margin-left: auto;\n}\n.qs-item[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.qs-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1.75rem;\n  font-weight: 900;\n  color: white;\n}\n.qs-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.dashboard-body[_ngcontent-%COMP%] {\n  padding: 2.5rem 1.5rem 5rem;\n}\n.dashboard-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 2rem;\n}\n.dash-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dash-sidebar[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: 700;\n  margin: 0;\n}\n.dash-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n}\n.dash-section-header[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n  text-decoration: none;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.enrolled-courses[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.enrolled-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 14px;\n  padding: 1rem 1.25rem;\n}\n.ec-thumb[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.4),\n      rgba(139, 92, 246, 0.3));\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.25rem;\n  color: rgba(255, 255, 255, 0.5);\n  flex-shrink: 0;\n}\n.ec-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.ec-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin: 0 0 0.5rem;\n}\n.ec-progress[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.ec-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 6px;\n  background: rgba(255, 255, 255, 0.06);\n  border-radius: 3px;\n  overflow: hidden;\n}\n.ec-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #6366f1,\n      #8b5cf6);\n  border-radius: 3px;\n}\n.ec-progress[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #a5b4fc;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.btn-continue[_ngcontent-%COMP%] {\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.25);\n  color: #a5b4fc;\n  text-decoration: none;\n  padding: 0.5rem 0.875rem;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  white-space: nowrap;\n  transition: all 0.2s;\n}\n.btn-continue[_ngcontent-%COMP%]:hover {\n  background: rgba(99, 102, 241, 0.25);\n}\n.empty-courses[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.75rem;\n}\n.empty-courses[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  color: rgba(255, 255, 255, 0.2);\n}\n.empty-courses[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.1rem;\n  margin: 0;\n}\n.empty-courses[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 0.875rem;\n  margin: 0;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  text-decoration: none;\n  padding: 0.75rem 1.5rem;\n  border-radius: 10px;\n  font-weight: 700;\n  transition: all 0.2s;\n}\n.dash-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.dash-widget[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 16px;\n  padding: 1.25rem;\n}\n.dash-widget[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  font-size: 0.95rem;\n}\n.activity-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.activity-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  align-items: flex-start;\n}\n.act-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.875rem;\n  flex-shrink: 0;\n}\n.act-icon.exercise[_ngcontent-%COMP%] {\n  background: rgba(99, 102, 241, 0.15);\n  color: #a5b4fc;\n}\n.act-icon.video[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #fca5a5;\n}\n.act-icon.achievement[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #fcd34d;\n}\n.activity-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.8rem;\n}\n.activity-item[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.4);\n  font-size: 0.75rem;\n}\n.progress-ring-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin: 1rem 0;\n}\n.progress-circle[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  background: conic-gradient(#6366f1 0% 72%, rgba(255, 255, 255, 0.06) 72% 100%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.pct[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: white;\n}\n.pct-label[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.progress-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n.pd-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.pd-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.8rem;\n}\n.pd-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 0.875rem;\n}\n@media (max-width: 900px) {\n  .dashboard-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .dh-quick-stats[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n}\n/*# sourceMappingURL=dashboard.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src\\app\\features\\dashboard\\dashboard.component.ts", lineNumber: 196 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-NPC445BP.js.map
