import {
  CoursesService
} from "./chunk-ZLJFVK2N.js";
import "./chunk-4ZV2UMLE.js";
import {
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  CommonModule,
  DecimalPipe,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-R7QVGOXT.js";

// src/app/features/home/home.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.title;
var _forTrack2 = ($index, $item) => $item.id;
var _forTrack3 = ($index, $item) => $item.name;
var _c0 = () => [1, 2, 3, 4, 5, 6];
var _c1 = (a0) => ["/cursos", a0];
var _c2 = () => [1, 2, 3, 4, 5];
function HomeComponent_For_140_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 106);
    \u0275\u0275listener("click", function HomeComponent_For_140_Template_button_click_0_listener() {
      const cat_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterCourses(cat_r2.value));
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.activeCategory() === cat_r2.value);
    \u0275\u0275advance();
    \u0275\u0275classMap(cat_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r2.label, " ");
  }
}
function HomeComponent_Conditional_141_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 107);
  }
}
function HomeComponent_Conditional_141_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275repeaterCreate(1, HomeComponent_Conditional_141_For_2_Template, 1, 0, "div", 107, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function HomeComponent_Conditional_142_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275text(2, " Popular");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_Conditional_142_For_2_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 42);
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const course_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("filled", s_r4 <= (course_r5.rating || 5));
  }
}
function HomeComponent_Conditional_142_For_2_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 127);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 128);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const course_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("$", course_r5.originalPrice, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", ctx_r2.discount(course_r5), "%");
  }
}
function HomeComponent_Conditional_142_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108)(1, "div", 109);
    \u0275\u0275element(2, "img", 110);
    \u0275\u0275elementStart(3, "div", 111);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, HomeComponent_Conditional_142_For_2_Conditional_5_Template, 3, 0, "div", 112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 113)(7, "div", 114);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h3", 115);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 116);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 117)(14, "span");
    \u0275\u0275element(15, "i", 118);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275element(18, "i", 40);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275element(21, "i", 119);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 120)(24, "div", 121);
    \u0275\u0275repeaterCreate(25, HomeComponent_Conditional_142_For_2_For_26_Template, 1, 2, "i", 122, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 123)(30, "div", 124)(31, "span", 125);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, HomeComponent_Conditional_142_For_2_Conditional_33_Template, 4, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 126);
    \u0275\u0275text(35, "Ver Curso \u2192");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const course_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(17, _c1, course_r5.slug));
    \u0275\u0275advance(2);
    \u0275\u0275property("src", course_r5.thumbnailUrl || "/assets/course-placeholder.svg", \u0275\u0275sanitizeUrl)("alt", course_r5.title);
    \u0275\u0275advance();
    \u0275\u0275classMap(course_r5.level);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.levelLabel(course_r5.level));
    \u0275\u0275advance();
    \u0275\u0275conditional(5, course_r5.isFeatured ? 5 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.categoryLabel(course_r5.category));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(course_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(course_r5.shortDescription);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", course_r5.totalLessons || 0, " lecciones");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", course_r5.totalExercises || 0, " ejercicios");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", course_r5.totalHours || 0, "h");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(19, _c2));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", (course_r5.rating || 5).toFixed(1), " (", course_r5.reviewCount || 0, ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(course_r5.price === 0 ? "Gratis" : "$" + course_r5.price);
    \u0275\u0275advance();
    \u0275\u0275conditional(33, course_r5.originalPrice > course_r5.price ? 33 : -1);
  }
}
function HomeComponent_Conditional_142_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275repeaterCreate(1, HomeComponent_Conditional_142_For_2_Template, 36, 20, "div", 108, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredCourses());
  }
}
function HomeComponent_For_161_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "div", 129);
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
    const feat_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275classMap(feat_r6.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(feat_r6.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(feat_r6.desc);
  }
}
function HomeComponent_For_227_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 130);
    \u0275\u0275listener("click", function HomeComponent_For_227_Template_button_click_0_listener() {
      const opt_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectAnswer(opt_r8.id));
    });
    \u0275\u0275elementStart(1, "span", 131);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.selectedAnswer() === opt_r8.id)("correct", ctx_r2.showResult() && opt_r8.id === ctx_r2.currentExercise().correct && ctx_r2.selectedAnswer() !== null)("wrong", ctx_r2.showResult() && ctx_r2.selectedAnswer() === opt_r8.id && opt_r8.id !== ctx_r2.currentExercise().correct);
    \u0275\u0275property("disabled", ctx_r2.showResult());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opt_r8.letter);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opt_r8.text, " ");
  }
}
function HomeComponent_Conditional_228_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 132);
    \u0275\u0275listener("click", function HomeComponent_Conditional_228_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.checkAnswer());
    });
    \u0275\u0275text(1, " Verificar Respuesta ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r2.selectedAnswer());
  }
}
function HomeComponent_Conditional_229_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 133);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "button", 134);
    \u0275\u0275listener("click", function HomeComponent_Conditional_229_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextExercise());
    });
    \u0275\u0275text(8, " Siguiente Ejercicio ");
    \u0275\u0275element(9, "i", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("correct", ctx_r2.isCorrect())("wrong", !ctx_r2.isCorrect());
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.isCorrect() ? "fas fa-check-circle" : "fas fa-times-circle");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.isCorrect() ? "\xA1Correcto!" : "Incorrecto");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.currentExercise().explanation);
  }
}
function HomeComponent_For_256_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 42);
  }
}
function HomeComponent_For_256_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "div", 135);
    \u0275\u0275repeaterCreate(2, HomeComponent_For_256_For_3_Template, 1, 0, "i", 42, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 136);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 137);
    \u0275\u0275element(7, "img", 138);
    \u0275\u0275elementStart(8, "div")(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(5, _c2));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1('"', t_r11.text, '"');
    \u0275\u0275advance(2);
    \u0275\u0275property("src", t_r11.avatar, \u0275\u0275sanitizeUrl)("alt", t_r11.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r11.role);
  }
}
function HomeComponent_For_270_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 140);
    \u0275\u0275text(1, "M\xE1s Popular");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_For_270_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275element(1, "i", 150);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r12 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", f_r12, "");
  }
}
function HomeComponent_For_270_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 139);
    \u0275\u0275template(1, HomeComponent_For_270_Conditional_1_Template, 2, 0, "div", 140);
    \u0275\u0275elementStart(2, "div", 141)(3, "div", 142);
    \u0275\u0275element(4, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 143)(8, "span", 144);
    \u0275\u0275text(9, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 145);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 146);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "p", 147);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "ul", 148);
    \u0275\u0275repeaterCreate(17, HomeComponent_For_270_For_18_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "a", 149);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const plan_r13 = ctx.$implicit;
    \u0275\u0275classProp("featured", plan_r13.featured);
    \u0275\u0275advance();
    \u0275\u0275conditional(1, plan_r13.featured ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(plan_r13.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(plan_r13.name);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(plan_r13.price);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", plan_r13.period, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(plan_r13.desc);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(plan_r13.features);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("btn-plan-featured", plan_r13.featured);
    \u0275\u0275property("routerLink", plan_r13.cta === "Ver Cursos" ? "/cursos" : "/auth/registro");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", plan_r13.cta, " ");
  }
}
var HomeComponent = class _HomeComponent {
  constructor(coursesService) {
    this.coursesService = coursesService;
    this.loading = signal(true);
    this.courses = signal([]);
    this.filteredCourses = signal([]);
    this.activeCategory = signal("all");
    this.selectedAnswer = signal(null);
    this.showResult = signal(false);
    this.correctCount = signal(0);
    this.totalAnswered = signal(0);
    this.exerciseIndex = signal(0);
    this.stats = signal({ students: 15420, courses: 24, exercises: 580 });
    this.categories = [
      { value: "all", label: "Todos", icon: "fas fa-th" },
      { value: "algebra", label: "\xC1lgebra", icon: "fas fa-superscript" },
      { value: "calculus", label: "C\xE1lculo", icon: "fas fa-infinity" },
      { value: "geometry", label: "Geometr\xEDa", icon: "fas fa-shapes" },
      { value: "statistics", label: "Estad\xEDstica", icon: "fas fa-chart-bar" },
      { value: "trigonometry", label: "Trigonometr\xEDa", icon: "fas fa-wave-square" }
    ];
    this.features = [
      { icon: "fas fa-brain", title: "Asistente IA", desc: "Obt\xE9n ayuda personalizada cuando te atascas" },
      { icon: "fas fa-chart-line", title: "Progreso en tiempo real", desc: "Monitorea tu avance con m\xE9tricas detalladas" },
      { icon: "fas fa-video", title: "Videos HD", desc: "Explicaciones claras con animaciones matem\xE1ticas" },
      { icon: "fas fa-mobile-alt", title: "Disponible 24/7", desc: "Aprende desde cualquier dispositivo, en cualquier momento" }
    ];
    this.exercises = [
      {
        question: "\xBFCu\xE1l es la derivada de f(x) = 3x\xB3 - 2x\xB2 + 5x - 1?",
        options: [
          { id: "a", letter: "A", text: "f'(x) = 9x\xB2 - 4x + 5" },
          { id: "b", letter: "B", text: "f'(x) = 3x\xB2 - 2x + 5" },
          { id: "c", letter: "C", text: "f'(x) = 6x\xB2 - 4x + 5" },
          { id: "d", letter: "D", text: "f'(x) = 9x\xB2 + 4x - 5" }
        ],
        correct: "a",
        explanation: "Usando la regla de la potencia: d/dx(x\u207F) = nx\u207F\u207B\xB9. Entonces: 3\xB73x\xB2 - 2\xB72x + 5 = 9x\xB2 - 4x + 5"
      },
      {
        question: "Simplifica: (2x\xB3 + 6x\xB2) \xF7 2x",
        options: [
          { id: "a", letter: "A", text: "x\xB2 + 3x" },
          { id: "b", letter: "B", text: "2x\xB2 + 3x" },
          { id: "c", letter: "C", text: "x\xB3 + 3x" },
          { id: "d", letter: "D", text: "4x\xB2 + 3" }
        ],
        correct: "a",
        explanation: "Dividimos cada t\xE9rmino: 2x\xB3/2x = x\xB2 y 6x\xB2/2x = 3x. Resultado: x\xB2 + 3x"
      },
      {
        question: "\xBFCu\xE1l es el valor de \u222B\u2080\xB9 x\xB2 dx?",
        options: [
          { id: "a", letter: "A", text: "1/3" },
          { id: "b", letter: "B", text: "1/2" },
          { id: "c", letter: "C", text: "1" },
          { id: "d", letter: "D", text: "2/3" }
        ],
        correct: "a",
        explanation: "\u222Bx\xB2 dx = x\xB3/3. Evaluando de 0 a 1: 1\xB3/3 - 0\xB3/3 = 1/3"
      }
    ];
    this.currentExercise = signal(this.exercises[0]);
    this.testimonials = [
      { name: "Carlos Mendoza", role: "Estudiante de Ingenier\xEDa", text: "Pas\xE9 de reprobar c\xE1lculo a ser de los mejores. Los ejercicios paso a paso son incre\xEDbles.", avatar: "https://ui-avatars.com/api/?name=Carlos+Mendoza&background=6366f1&color=fff" },
      { name: "Mar\xEDa Fern\xE1ndez", role: "Alumna de Bachillerato", text: "La IA me ayuda cuando no entiendo algo. Es como tener un tutor privado a cualquier hora.", avatar: "https://ui-avatars.com/api/?name=Maria+Fernandez&background=8b5cf6&color=fff" },
      { name: "Juan P\xE9rez", role: "Universitario de F\xEDsica", text: "Los videos son claros y los ejercicios interactivos hacen que estudiar sea entretenido.", avatar: "https://ui-avatars.com/api/?name=Juan+Perez&background=06b6d4&color=fff" },
      { name: "Laura Gonz\xE1lez", role: "Preparatoria", text: "Mejor\xE9 mis notas desde el primer mes. La plataforma es f\xE1cil de usar y el contenido es excelente.", avatar: "https://ui-avatars.com/api/?name=Laura+Gonzalez&background=10b981&color=fff" },
      { name: "Diego Ram\xEDrez", role: "Ingeniero en formaci\xF3n", text: "El mejor dinero invertido en mi carrera. Aprend\xED m\xE1s aqu\xED que en semestres completos.", avatar: "https://ui-avatars.com/api/?name=Diego+Ramirez&background=f59e0b&color=fff" },
      { name: "Ana Castillo", role: "Docente de Secundaria", text: "Uso MathPro para preparar mis clases. El material es de alta calidad y muy bien explicado.", avatar: "https://ui-avatars.com/api/?name=Ana+Castillo&background=ef4444&color=fff" }
    ];
    this.plans = [
      {
        name: "B\xE1sico",
        price: 0,
        period: "mes",
        desc: "Empieza tu camino matem\xE1tico",
        icon: "fas fa-seedling",
        featured: false,
        cta: "Ver Cursos",
        features: ["5 ejercicios por d\xEDa", "2 cursos de prueba", "Videos introductorios", "Foros de la comunidad"]
      },
      {
        name: "Pro",
        price: 19,
        period: "mes",
        desc: "Para estudiantes serios",
        icon: "fas fa-star",
        featured: true,
        cta: "Empezar Pro",
        features: ["Ejercicios ilimitados", "Todos los cursos", "Videos HD completos", "Asistente IA", "Ex\xE1menes con correcci\xF3n", "Certificados digitales", "Soporte prioritario"]
      },
      {
        name: "Anual",
        price: 149,
        period: "a\xF1o",
        desc: "El mejor valor \u2014 ahorra 34%",
        icon: "fas fa-crown",
        featured: false,
        cta: "Empezar Anual",
        features: ["Todo lo de Pro", "Acceso de por vida a comprados", "Mentor\xEDa en grupo mensual", "Descargables exclusivos", "Acceso anticipado a nuevos cursos"]
      }
    ];
  }
  ngOnInit() {
    this.coursesService.getAll({ featured: true }).subscribe({
      next: (res) => {
        this.courses.set(res.items);
        this.filteredCourses.set(res.items.slice(0, 6));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.filteredCourses.set(this.mockCourses());
      }
    });
    this.coursesService.getStats().subscribe((s) => {
      this.stats.set({ students: s.totalStudents || 15420, courses: s.totalCourses || 24, exercises: s.totalExercises || 580 });
    });
  }
  filterCourses(category) {
    this.activeCategory.set(category);
    const all = this.courses();
    this.filteredCourses.set(category === "all" ? all.slice(0, 6) : all.filter((c) => c.category === category).slice(0, 6));
  }
  selectAnswer(id) {
    if (!this.showResult())
      this.selectedAnswer.set(id);
  }
  checkAnswer() {
    if (!this.selectedAnswer())
      return;
    this.showResult.set(true);
    this.totalAnswered.update((n) => n + 1);
    if (this.selectedAnswer() === this.currentExercise().correct) {
      this.correctCount.update((n) => n + 1);
    }
  }
  nextExercise() {
    const next = (this.exerciseIndex() + 1) % this.exercises.length;
    this.exerciseIndex.set(next);
    this.currentExercise.set(this.exercises[next]);
    this.selectedAnswer.set(null);
    this.showResult.set(false);
  }
  isCorrect() {
    return this.selectedAnswer() === this.currentExercise().correct;
  }
  levelLabel(level) {
    return { beginner: "B\xE1sico", intermediate: "Intermedio", advanced: "Avanzado" }[level] || level;
  }
  categoryLabel(cat) {
    return { algebra: "\xC1lgebra", calculus: "C\xE1lculo", geometry: "Geometr\xEDa", statistics: "Estad\xEDstica", trigonometry: "Trigonometr\xEDa", arithmetic: "Aritm\xE9tica" }[cat] || cat;
  }
  discount(course) {
    return Math.round((course.originalPrice - course.price) / course.originalPrice * 100);
  }
  mockCourses() {
    const desc = "";
    return [
      { id: "1", title: "\xC1lgebra Desde Cero", description: desc, shortDescription: "Fundamentos completos del \xE1lgebra para principiantes", category: "algebra", level: "beginner", price: 29, originalPrice: 49, currency: "usd", thumbnailUrl: "", instructorName: "Prof. Garc\xEDa", topics: [], requirements: [], whatYouLearn: [], totalLessons: 45, totalExercises: 120, totalVideos: 45, totalHours: 18, rating: 4.9, reviewCount: 234, studentCount: 1820, isFeatured: true, slug: "algebra-desde-cero" },
      { id: "2", title: "C\xE1lculo Diferencial", description: desc, shortDescription: "Domina l\xEDmites, derivadas y sus aplicaciones", category: "calculus", level: "intermediate", price: 39, originalPrice: 59, currency: "usd", thumbnailUrl: "", instructorName: "Prof. Mart\xEDnez", topics: [], requirements: [], whatYouLearn: [], totalLessons: 60, totalExercises: 180, totalVideos: 60, totalHours: 24, rating: 4.8, reviewCount: 189, studentCount: 1240, isFeatured: true, slug: "calculo-diferencial" },
      { id: "3", title: "Geometr\xEDa Anal\xEDtica", description: desc, shortDescription: "Puntos, l\xEDneas, c\xF3nicas y geometr\xEDa espacial", category: "geometry", level: "intermediate", price: 29, originalPrice: 45, currency: "usd", thumbnailUrl: "", instructorName: "Prof. L\xF3pez", topics: [], requirements: [], whatYouLearn: [], totalLessons: 40, totalExercises: 90, totalVideos: 40, totalHours: 16, rating: 4.7, reviewCount: 145, studentCount: 890, isFeatured: false, slug: "geometria-analitica" },
      { id: "4", title: "Estad\xEDstica y Probabilidad", description: desc, shortDescription: "Estad\xEDstica descriptiva, inferencial y probabilidad", category: "statistics", level: "intermediate", price: 34, originalPrice: 54, currency: "usd", thumbnailUrl: "", instructorName: "Prof. Rodr\xEDguez", topics: [], requirements: [], whatYouLearn: [], totalLessons: 50, totalExercises: 140, totalVideos: 50, totalHours: 20, rating: 4.9, reviewCount: 210, studentCount: 1560, isFeatured: true, slug: "estadistica-probabilidad" },
      { id: "5", title: "Trigonometr\xEDa Completa", description: desc, shortDescription: "Funciones trigonom\xE9tricas, identidades y aplicaciones", category: "trigonometry", level: "intermediate", price: 0, originalPrice: 0, currency: "usd", thumbnailUrl: "", instructorName: "Prof. S\xE1nchez", topics: [], requirements: [], whatYouLearn: [], totalLessons: 30, totalExercises: 80, totalVideos: 30, totalHours: 12, rating: 4.6, reviewCount: 98, studentCount: 2100, isFeatured: false, slug: "trigonometria-completa" },
      { id: "6", title: "C\xE1lculo Integral", description: desc, shortDescription: "Integrales definidas, indefinidas y sus aplicaciones", category: "calculus", level: "advanced", price: 49, originalPrice: 79, currency: "usd", thumbnailUrl: "", instructorName: "Prof. Mart\xEDnez", topics: [], requirements: [], whatYouLearn: [], totalLessons: 70, totalExercises: 200, totalVideos: 70, totalHours: 28, rating: 4.9, reviewCount: 156, studentCount: 780, isFeatured: true, slug: "calculo-integral" }
    ];
  }
  static {
    this.\u0275fac = function HomeComponent_Factory(t) {
      return new (t || _HomeComponent)(\u0275\u0275directiveInject(CoursesService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 298, vars: 17, consts: [[1, "hero"], [1, "hero-bg"], [1, "math-float", "f1"], [1, "math-float", "f2"], [1, "math-float", "f3"], [1, "math-float", "f4"], [1, "math-float", "f5"], [1, "math-float", "f6"], [1, "orb", "orb1"], [1, "orb", "orb2"], [1, "orb", "orb3"], [1, "hero-content"], [1, "hero-text"], [1, "hero-badge"], [1, "badge-dot"], [1, "hero-title"], [1, "gradient-text"], [1, "hero-desc"], [1, "hero-cta"], ["routerLink", "/auth/registro", 1, "btn-hero-primary"], [1, "fas", "fa-rocket"], ["routerLink", "/cursos", 1, "btn-hero-secondary"], [1, "fas", "fa-play"], [1, "hero-stats"], [1, "stat"], [1, "stat-div"], [1, "hero-visual"], [1, "math-card", "mc1"], [1, "mc-label"], [1, "mc-formula"], [1, "math-card", "mc2"], [1, "math-card", "mc3"], [1, "math-card", "mc4"], [1, "hero-badge-float"], [1, "fas", "fa-brain"], [1, "stats-band"], [1, "band-container"], [1, "band-item"], [1, "fas", "fa-graduation-cap"], [1, "fas", "fa-book-open"], [1, "fas", "fa-pencil-alt"], [1, "fas", "fa-video"], [1, "fas", "fa-star"], [1, "section", "courses-section"], [1, "container"], [1, "section-header"], [1, "section-tag"], [1, "category-tabs"], [1, "tab-btn", 3, "active"], [1, "courses-grid"], [1, "section-cta"], ["routerLink", "/cursos", 1, "btn-primary-lg"], [1, "fas", "fa-arrow-right"], [1, "section", "why-section"], [1, "why-grid"], [1, "why-text"], [1, "why-features"], [1, "why-feat"], ["routerLink", "/auth/registro", 1, "btn-primary-lg"], [1, "why-visual"], [1, "progress-card"], [1, "pc-header"], ["src", "https://ui-avatars.com/api/?name=Ana+Garc\xEDa&background=6366f1&color=fff", "alt", "Ana"], [1, "pc-streak"], [1, "fas", "fa-fire"], [1, "pc-body"], [1, "pc-progress-item"], [1, "pc-bar"], [1, "pc-fill", 2, "width", "85%"], [1, "pc-fill", 2, "width", "60%"], [1, "pc-fill", 2, "width", "40%"], [1, "pc-footer"], [1, "pc-achievement"], [1, "fas", "fa-trophy"], [1, "pc-exercises"], [1, "ex-num"], [1, "section", "exercise-section"], [1, "exercise-demo"], [1, "ex-problem"], [1, "ex-badge"], [1, "fas", "fa-calculator"], [1, "ex-options"], [1, "ex-option", 3, "selected", "correct", "wrong", "disabled"], [1, "btn-submit", 3, "disabled"], [1, "ex-sidebar"], [1, "ex-info-card"], [1, "fas", "fa-chart-line"], [1, "ex-cta-card"], ["routerLink", "/auth/registro", 1, "btn-primary-sm"], [1, "section", "testimonials-section"], [1, "testimonials-grid"], [1, "testimonial-card"], [1, "section", "pricing-section"], [1, "pricing-grid"], [1, "pricing-card", 3, "featured"], [1, "cta-final"], [1, "cta-orbs"], [1, "cta-orb", "co1"], [1, "cta-orb", "co2"], [1, "cta-content"], [1, "cta-actions"], ["routerLink", "/cursos", 1, "btn-hero-ghost"], [1, "cta-trust"], [1, "fas", "fa-shield-alt"], [1, "fas", "fa-undo"], [1, "fas", "fa-lock"], [1, "tab-btn", 3, "click"], [1, "course-card", "skeleton"], [1, "course-card", 3, "routerLink"], [1, "card-thumb"], ["loading", "lazy", 3, "src", "alt"], [1, "card-level"], [1, "card-featured"], [1, "card-body"], [1, "card-category"], [1, "card-title"], [1, "card-desc"], [1, "card-meta"], [1, "fas", "fa-book"], [1, "fas", "fa-clock"], [1, "card-rating"], [1, "stars"], [1, "fas", "fa-star", 3, "filled"], [1, "card-footer"], [1, "card-price"], [1, "price-current"], [1, "btn-card"], [1, "price-original"], [1, "price-badge"], [1, "feat-icon"], [1, "ex-option", 3, "click", "disabled"], [1, "opt-letter"], [1, "btn-submit", 3, "click", "disabled"], [1, "ex-result"], [1, "btn-submit", 3, "click"], [1, "t-stars"], [1, "t-text"], [1, "t-author"], [3, "src", "alt"], [1, "pricing-card"], [1, "plan-badge"], [1, "plan-header"], [1, "plan-icon"], [1, "plan-price"], [1, "price-currency"], [1, "price-amount"], [1, "price-period"], [1, "plan-desc"], [1, "plan-features"], [1, "btn-plan", 3, "routerLink"], [1, "fas", "fa-check"]], template: function HomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275text(3, "\u222B");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275text(5, "\u03C0");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 4);
        \u0275\u0275text(7, "\u2211");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 5);
        \u0275\u0275text(9, "\u221A");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 6);
        \u0275\u0275text(11, "\u221E");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "div", 7);
        \u0275\u0275text(13, "\u0394");
        \u0275\u0275elementEnd();
        \u0275\u0275element(14, "div", 8)(15, "div", 9)(16, "div", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 11)(18, "div", 12)(19, "div", 13);
        \u0275\u0275element(20, "span", 14);
        \u0275\u0275text(21, " Plataforma l\xEDder de matem\xE1ticas online ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "h1", 15);
        \u0275\u0275text(23, " Domina las ");
        \u0275\u0275elementStart(24, "span", 16);
        \u0275\u0275text(25, "Matem\xE1ticas");
        \u0275\u0275elementEnd();
        \u0275\u0275text(26, " de una vez por todas ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "p", 17);
        \u0275\u0275text(28, " +500 ejercicios resueltos paso a paso, videos HD, ex\xE1menes interactivos y asistencia con IA. Todo lo que necesitas para sobresalir. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 18)(30, "a", 19);
        \u0275\u0275element(31, "i", 20);
        \u0275\u0275text(32, " Empezar Gratis Ahora ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "a", 21);
        \u0275\u0275element(34, "i", 22);
        \u0275\u0275text(35, " Ver Cursos ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "div", 23)(37, "div", 24)(38, "strong");
        \u0275\u0275text(39);
        \u0275\u0275pipe(40, "number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "span");
        \u0275\u0275text(42, "Estudiantes");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(43, "div", 25);
        \u0275\u0275elementStart(44, "div", 24)(45, "strong");
        \u0275\u0275text(46);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "span");
        \u0275\u0275text(48, "Ejercicios");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(49, "div", 25);
        \u0275\u0275elementStart(50, "div", 24)(51, "strong");
        \u0275\u0275text(52, "4.9 \u2605");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "span");
        \u0275\u0275text(54, "Calificaci\xF3n");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(55, "div", 25);
        \u0275\u0275elementStart(56, "div", 24)(57, "strong");
        \u0275\u0275text(58, "24/7");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "span");
        \u0275\u0275text(60, "Disponible");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(61, "div", 26)(62, "div", 27)(63, "div", 28);
        \u0275\u0275text(64, "Polinomio Homog\xE9neo");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(65, "div", 29);
        \u0275\u0275text(66, "x\xB2y + xy\xB2 + y\xB3");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(67, "div", 30)(68, "div", 28);
        \u0275\u0275text(69, "Derivada");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(70, "div", 29);
        \u0275\u0275text(71, "f'(x) = 3x\xB2 - 2x + 5");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(72, "div", 31)(73, "div", 28);
        \u0275\u0275text(74, "Integral");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(75, "div", 29);
        \u0275\u0275text(76, "\u222B x\xB2 dx = x\xB3/3 + C");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(77, "div", 32)(78, "div", 28);
        \u0275\u0275text(79, "Identidad de Euler");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(80, "div", 29);
        \u0275\u0275text(81, "e^(i\u03C0) + 1 = 0");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(82, "div", 33);
        \u0275\u0275element(83, "i", 34);
        \u0275\u0275elementStart(84, "div")(85, "strong");
        \u0275\u0275text(86, "IA Integrada");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(87, "span");
        \u0275\u0275text(88, "Asistente 24/7");
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(89, "section", 35)(90, "div", 36)(91, "div", 37);
        \u0275\u0275element(92, "i", 38);
        \u0275\u0275elementStart(93, "div")(94, "strong");
        \u0275\u0275text(95);
        \u0275\u0275pipe(96, "number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(97, "span");
        \u0275\u0275text(98, "Estudiantes Activos");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(99, "div", 37);
        \u0275\u0275element(100, "i", 39);
        \u0275\u0275elementStart(101, "div")(102, "strong");
        \u0275\u0275text(103);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(104, "span");
        \u0275\u0275text(105, "Cursos Disponibles");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(106, "div", 37);
        \u0275\u0275element(107, "i", 40);
        \u0275\u0275elementStart(108, "div")(109, "strong");
        \u0275\u0275text(110);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(111, "span");
        \u0275\u0275text(112, "Ejercicios Resueltos");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(113, "div", 37);
        \u0275\u0275element(114, "i", 41);
        \u0275\u0275elementStart(115, "div")(116, "strong");
        \u0275\u0275text(117, "+200");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(118, "span");
        \u0275\u0275text(119, "Videos HD");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(120, "div", 37);
        \u0275\u0275element(121, "i", 42);
        \u0275\u0275elementStart(122, "div")(123, "strong");
        \u0275\u0275text(124, "4.9/5");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(125, "span");
        \u0275\u0275text(126, "Calificaci\xF3n Media");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(127, "section", 43)(128, "div", 44)(129, "div", 45)(130, "div", 46);
        \u0275\u0275text(131, "Nuestros Cursos");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(132, "h2");
        \u0275\u0275text(133, "Aprende con los Mejores ");
        \u0275\u0275elementStart(134, "span", 16);
        \u0275\u0275text(135, "Cursos de Matem\xE1ticas");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(136, "p");
        \u0275\u0275text(137, "Contenido dise\xF1ado por expertos, con ejercicios pr\xE1cticos y evaluaciones continuas");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(138, "div", 47);
        \u0275\u0275repeaterCreate(139, HomeComponent_For_140_Template, 3, 5, "button", 48, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(141, HomeComponent_Conditional_141_Template, 3, 1, "div", 49)(142, HomeComponent_Conditional_142_Template, 3, 0);
        \u0275\u0275elementStart(143, "div", 50)(144, "a", 51);
        \u0275\u0275text(145, " Ver Todos los Cursos ");
        \u0275\u0275element(146, "i", 52);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(147, "section", 53)(148, "div", 44)(149, "div", 54)(150, "div", 55)(151, "div", 46);
        \u0275\u0275text(152, "\xBFPor qu\xE9 MathPro?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(153, "h2");
        \u0275\u0275text(154, "La plataforma dise\xF1ada para que ");
        \u0275\u0275elementStart(155, "span", 16);
        \u0275\u0275text(156, "realmente aprendas");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(157, "p");
        \u0275\u0275text(158, "No solo teor\xEDa. Aprendes haciendo, con feedback inmediato y seguimiento de tu progreso.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(159, "div", 56);
        \u0275\u0275repeaterCreate(160, HomeComponent_For_161_Template, 8, 4, "div", 57, _forTrack1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(162, "a", 58);
        \u0275\u0275text(163, " Crear Cuenta Gratis ");
        \u0275\u0275element(164, "i", 52);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(165, "div", 59)(166, "div", 60)(167, "div", 61);
        \u0275\u0275element(168, "img", 62);
        \u0275\u0275elementStart(169, "div")(170, "strong");
        \u0275\u0275text(171, "Ana Garc\xEDa");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(172, "span");
        \u0275\u0275text(173, "Estudiante de Ingenier\xEDa");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(174, "div", 63);
        \u0275\u0275element(175, "i", 64);
        \u0275\u0275text(176, " 15 d\xEDas");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(177, "div", 65)(178, "div", 66)(179, "span");
        \u0275\u0275text(180, "C\xE1lculo I");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(181, "div", 67);
        \u0275\u0275element(182, "div", 68);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(183, "span");
        \u0275\u0275text(184, "85%");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(185, "div", 66)(186, "span");
        \u0275\u0275text(187, "\xC1lgebra Lineal");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(188, "div", 67);
        \u0275\u0275element(189, "div", 69);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(190, "span");
        \u0275\u0275text(191, "60%");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(192, "div", 66)(193, "span");
        \u0275\u0275text(194, "Estad\xEDstica");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(195, "div", 67);
        \u0275\u0275element(196, "div", 70);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(197, "span");
        \u0275\u0275text(198, "40%");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(199, "div", 71)(200, "div", 72);
        \u0275\u0275element(201, "i", 73);
        \u0275\u0275text(202, " 12 logros desbloqueados");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(203, "div", 74)(204, "span", 75);
        \u0275\u0275text(205, "142");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(206, "span");
        \u0275\u0275text(207, "ejercicios completados");
        \u0275\u0275elementEnd()()()()()()()();
        \u0275\u0275elementStart(208, "section", 76)(209, "div", 44)(210, "div", 45)(211, "div", 46);
        \u0275\u0275text(212, "Ejercicio Interactivo");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(213, "h2");
        \u0275\u0275text(214, "Practica y valida tu conocimiento ");
        \u0275\u0275elementStart(215, "span", 16);
        \u0275\u0275text(216, "al instante");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(217, "div", 77)(218, "div", 78)(219, "div", 79);
        \u0275\u0275element(220, "i", 80);
        \u0275\u0275elementStart(221, "span");
        \u0275\u0275text(222, "\xC1lgebra \xB7 Nivel: Medio");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(223, "h3");
        \u0275\u0275text(224);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(225, "div", 81);
        \u0275\u0275repeaterCreate(226, HomeComponent_For_227_Template, 4, 9, "button", 82, _forTrack2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(228, HomeComponent_Conditional_228_Template, 2, 1, "button", 83)(229, HomeComponent_Conditional_229_Template, 10, 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(230, "div", 84)(231, "div", 85);
        \u0275\u0275element(232, "i", 86);
        \u0275\u0275elementStart(233, "div")(234, "strong");
        \u0275\u0275text(235, "Tu rendimiento");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(236, "span");
        \u0275\u0275text(237);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(238, "div", 87)(239, "h4");
        \u0275\u0275text(240, "\xBFQuieres m\xE1s ejercicios?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(241, "p");
        \u0275\u0275text(242, "Accede a +500 ejercicios con soluciones paso a paso");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(243, "a", 88);
        \u0275\u0275text(244, " Acceder Gratis ");
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(245, "section", 89)(246, "div", 44)(247, "div", 45)(248, "div", 46);
        \u0275\u0275text(249, "Testimonios");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(250, "h2");
        \u0275\u0275text(251, "Lo que dicen nuestros ");
        \u0275\u0275elementStart(252, "span", 16);
        \u0275\u0275text(253, "estudiantes");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(254, "div", 90);
        \u0275\u0275repeaterCreate(255, HomeComponent_For_256_Template, 13, 6, "div", 91, _forTrack3);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(257, "section", 92)(258, "div", 44)(259, "div", 45)(260, "div", 46);
        \u0275\u0275text(261, "Precios");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(262, "h2");
        \u0275\u0275text(263, "Invierte en tu ");
        \u0275\u0275elementStart(264, "span", 16);
        \u0275\u0275text(265, "futuro acad\xE9mico");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(266, "p");
        \u0275\u0275text(267, "Elige el plan que mejor se adapte a tus necesidades");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(268, "div", 93);
        \u0275\u0275repeaterCreate(269, HomeComponent_For_270_Template, 21, 13, "div", 94, _forTrack3);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(271, "section", 95)(272, "div", 96);
        \u0275\u0275element(273, "div", 97)(274, "div", 98);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(275, "div", 44)(276, "div", 99)(277, "h2");
        \u0275\u0275text(278, "\xBFListo para dominar las matem\xE1ticas?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(279, "p");
        \u0275\u0275text(280);
        \u0275\u0275pipe(281, "number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(282, "div", 100)(283, "a", 19);
        \u0275\u0275element(284, "i", 20);
        \u0275\u0275text(285, " Comenzar Ahora \u2014 Es Gratis ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(286, "a", 101);
        \u0275\u0275text(287, " Explorar Cursos ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(288, "div", 102)(289, "span");
        \u0275\u0275element(290, "i", 103);
        \u0275\u0275text(291, " Sin tarjeta requerida");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(292, "span");
        \u0275\u0275element(293, "i", 104);
        \u0275\u0275text(294, " Garant\xEDa 30 d\xEDas");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(295, "span");
        \u0275\u0275element(296, "i", 105);
        \u0275\u0275text(297, " Pago seguro");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(39);
        \u0275\u0275textInterpolate1("+", \u0275\u0275pipeBind1(40, 11, ctx.stats().students), "");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("+", ctx.stats().exercises, "");
        \u0275\u0275advance(49);
        \u0275\u0275textInterpolate1("+", \u0275\u0275pipeBind1(96, 13, ctx.stats().students), "");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("+", ctx.stats().courses, "");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("+", ctx.stats().exercises, "");
        \u0275\u0275advance(29);
        \u0275\u0275repeater(ctx.categories);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(141, ctx.loading() ? 141 : 142);
        \u0275\u0275advance(19);
        \u0275\u0275repeater(ctx.features);
        \u0275\u0275advance(64);
        \u0275\u0275textInterpolate(ctx.currentExercise().question);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.currentExercise().options);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(228, !ctx.showResult() ? 228 : 229);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate2("", ctx.correctCount(), "/", ctx.totalAnswered(), " correctas");
        \u0275\u0275advance(18);
        \u0275\u0275repeater(ctx.testimonials);
        \u0275\u0275advance(14);
        \u0275\u0275repeater(ctx.plans);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate1("\xDAnete a m\xE1s de ", \u0275\u0275pipeBind1(281, 15, ctx.stats().students), " estudiantes que ya est\xE1n aprendiendo con MathPro");
      }
    }, dependencies: [CommonModule, DecimalPipe, RouterLink], styles: ['\n\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  padding-top: 70px;\n  overflow: hidden;\n  background:\n    radial-gradient(\n      ellipse at top left,\n      rgba(99, 102, 241, 0.15) 0%,\n      transparent 60%),\n    radial-gradient(\n      ellipse at bottom right,\n      rgba(139, 92, 246, 0.12) 0%,\n      transparent 60%);\n}\n.hero-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n.orb[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  filter: blur(80px);\n  opacity: 0.15;\n}\n.orb1[_ngcontent-%COMP%] {\n  width: 600px;\n  height: 600px;\n  background: #6366f1;\n  top: -200px;\n  left: -200px;\n}\n.orb2[_ngcontent-%COMP%] {\n  width: 400px;\n  height: 400px;\n  background: #8b5cf6;\n  bottom: -100px;\n  right: 10%;\n}\n.orb3[_ngcontent-%COMP%] {\n  width: 300px;\n  height: 300px;\n  background: #06b6d4;\n  top: 40%;\n  left: 50%;\n}\n.math-float[_ngcontent-%COMP%] {\n  position: absolute;\n  font-size: 4rem;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.04);\n  pointer-events: none;\n  animation: _ngcontent-%COMP%_float 6s ease-in-out infinite;\n}\n.f1[_ngcontent-%COMP%] {\n  top: 15%;\n  left: 5%;\n  font-size: 6rem;\n  animation-delay: 0s;\n}\n.f2[_ngcontent-%COMP%] {\n  top: 60%;\n  left: 8%;\n  animation-delay: 1s;\n}\n.f3[_ngcontent-%COMP%] {\n  top: 20%;\n  right: 5%;\n  font-size: 5rem;\n  animation-delay: 2s;\n}\n.f4[_ngcontent-%COMP%] {\n  bottom: 20%;\n  left: 15%;\n  animation-delay: 1.5s;\n}\n.f5[_ngcontent-%COMP%] {\n  top: 75%;\n  right: 12%;\n  font-size: 5rem;\n  animation-delay: 0.5s;\n}\n.f6[_ngcontent-%COMP%] {\n  top: 35%;\n  right: 20%;\n  animation-delay: 3s;\n}\n@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0) rotate(0deg);\n  }\n  50% {\n    transform: translateY(-20px) rotate(5deg);\n  }\n}\n.hero-content[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 4rem 1.5rem;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4rem;\n  align-items: center;\n  width: 100%;\n}\n.hero-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.3);\n  padding: 0.4rem 1rem;\n  border-radius: 100px;\n  font-size: 0.85rem;\n  color: #a5b4fc;\n  margin-bottom: 1.5rem;\n}\n.badge-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  background: #6366f1;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_pulse 2s infinite;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.4;\n  }\n}\n.hero-title[_ngcontent-%COMP%] {\n  font-size: clamp(2.5rem, 5vw, 4rem);\n  font-weight: 900;\n  line-height: 1.1;\n  font-family: "Space Grotesk", sans-serif;\n  color: white;\n  margin: 0 0 1.5rem;\n}\n.gradient-text[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1 0%,\n      #8b5cf6 50%,\n      #06b6d4 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n.hero-desc[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: rgba(255, 255, 255, 0.65);\n  line-height: 1.7;\n  margin-bottom: 2rem;\n}\n.hero-cta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n  margin-bottom: 2.5rem;\n}\n.btn-hero-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  text-decoration: none;\n  padding: 0.875rem 1.75rem;\n  border-radius: 12px;\n  font-weight: 700;\n  font-size: 1rem;\n  transition: all 0.3s;\n  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);\n}\n.btn-hero-primary[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 30px rgba(99, 102, 241, 0.5);\n}\n.btn-hero-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  color: white;\n  text-decoration: none;\n  padding: 0.875rem 1.75rem;\n  border-radius: 12px;\n  font-weight: 600;\n  font-size: 1rem;\n  transition: all 0.3s;\n}\n.btn-hero-secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.12);\n}\n.hero-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.5rem;\n  flex-wrap: wrap;\n}\n.stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: white;\n  font-family: "Space Grotesk", sans-serif;\n}\n.stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.stat-div[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 40px;\n  background: rgba(255, 255, 255, 0.1);\n}\n.hero-visual[_ngcontent-%COMP%] {\n  position: relative;\n  height: 500px;\n}\n.math-card[_ngcontent-%COMP%] {\n  position: absolute;\n  background: rgba(255, 255, 255, 0.06);\n  -webkit-backdrop-filter: blur(20px);\n  backdrop-filter: blur(20px);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  padding: 1.25rem 1.5rem;\n  animation: _ngcontent-%COMP%_float 6s ease-in-out infinite;\n}\n.mc1[_ngcontent-%COMP%] {\n  top: 0;\n  left: 0;\n  right: 15%;\n  animation-delay: 0s;\n}\n.mc2[_ngcontent-%COMP%] {\n  top: 30%;\n  left: 10%;\n  right: 5%;\n  animation-delay: 1.5s;\n}\n.mc3[_ngcontent-%COMP%] {\n  top: 58%;\n  left: 0;\n  right: 20%;\n  animation-delay: 0.75s;\n}\n.mc4[_ngcontent-%COMP%] {\n  bottom: 0;\n  right: 0;\n  left: 20%;\n  animation-delay: 2.25s;\n}\n.mc-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #a5b4fc;\n  margin-bottom: 0.5rem;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.mc-formula[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: white;\n  font-family: "Space Grotesk", sans-serif;\n}\n.hero-badge-float[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 40px;\n  right: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.3),\n      rgba(139, 92, 246, 0.3));\n  border: 1px solid rgba(99, 102, 241, 0.3);\n  border-radius: 14px;\n  padding: 0.875rem 1.25rem;\n  color: white;\n}\n.hero-badge-float[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: #a5b4fc;\n}\n.hero-badge-float[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.9rem;\n}\n.hero-badge-float[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgba(255, 255, 255, 0.6);\n}\n.stats-band[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.03);\n  border-top: 1px solid rgba(255, 255, 255, 0.05);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.05);\n  padding: 2rem 0;\n}\n.band-container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4rem;\n  flex-wrap: wrap;\n}\n.band-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.band-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: var(--accent);\n}\n.band-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: white;\n}\n.band-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.section[_ngcontent-%COMP%] {\n  padding: 6rem 0;\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.section-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 3rem;\n}\n.section-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.3);\n  color: #a5b4fc;\n  padding: 0.35rem 1rem;\n  border-radius: 100px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.section-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: clamp(1.75rem, 3vw, 2.5rem);\n  font-weight: 800;\n  color: white;\n  margin-bottom: 1rem;\n}\n.section-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  max-width: 600px;\n  margin: 0 auto;\n}\n.courses-section[_ngcontent-%COMP%] {\n  background: transparent;\n}\n.category-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: center;\n  margin-bottom: 2.5rem;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.7);\n  padding: 0.5rem 1.25rem;\n  border-radius: 100px;\n  cursor: pointer;\n  font-size: 0.875rem;\n  transition: all 0.2s;\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(99, 102, 241, 0.15);\n  color: white;\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border-color: transparent;\n}\n.courses-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 3rem;\n}\n.course-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 20px;\n  overflow: hidden;\n  cursor: pointer;\n  transition: all 0.3s;\n  display: flex;\n  flex-direction: column;\n}\n.course-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  border-color: rgba(99, 102, 241, 0.3);\n  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);\n}\n.course-card.skeleton[_ngcontent-%COMP%] {\n  height: 420px;\n  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0%, 100% {\n    background: rgba(255, 255, 255, 0.04);\n  }\n  50% {\n    background: rgba(255, 255, 255, 0.07);\n  }\n}\n.card-thumb[_ngcontent-%COMP%] {\n  position: relative;\n  height: 200px;\n  overflow: hidden;\n}\n.card-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s;\n}\n.course-card[_ngcontent-%COMP%]:hover   .card-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n}\n.card-thumb[_ngcontent-%COMP%]:empty, .card-thumb[_ngcontent-%COMP%]   img[src=""][_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.3),\n      rgba(139, 92, 246, 0.3));\n}\n.card-level[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1rem;\n  left: 1rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 100px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.card-level.beginner[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n}\n.card-level.intermediate[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fcd34d;\n}\n.card-level.advanced[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n}\n.card-featured[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  padding: 0.25rem 0.75rem;\n  border-radius: 100px;\n  font-size: 0.75rem;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n.card-category[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #a5b4fc;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.card-title[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: white;\n  line-height: 1.3;\n  margin: 0;\n}\n.card-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: rgba(255, 255, 255, 0.6);\n  line-height: 1.5;\n  margin: 0;\n}\n.card-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n  flex-wrap: wrap;\n}\n.card-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.3rem;\n}\n.card-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #6366f1;\n}\n.card-rating[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: auto;\n}\n.stars[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n}\n.stars[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: rgba(255, 255, 255, 0.15);\n}\n.stars[_ngcontent-%COMP%]   i.filled[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.card-rating[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-top: 0.75rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n}\n.card-price[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.price-current[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 800;\n  color: white;\n}\n.price-original[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: rgba(255, 255, 255, 0.3);\n  text-decoration: line-through;\n}\n.price-badge[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.btn-card[_ngcontent-%COMP%] {\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.3);\n  color: #a5b4fc;\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 600;\n  transition: all 0.2s;\n  white-space: nowrap;\n}\n.btn-card[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border-color: transparent;\n}\n.section-cta[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.btn-primary-lg[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  text-decoration: none;\n  padding: 0.875rem 2rem;\n  border-radius: 12px;\n  font-weight: 700;\n  font-size: 1rem;\n  transition: all 0.3s;\n  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);\n}\n.btn-primary-lg[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 30px rgba(99, 102, 241, 0.5);\n}\n.why-section[_ngcontent-%COMP%] {\n  background:\n    radial-gradient(\n      ellipse at center,\n      rgba(99, 102, 241, 0.05) 0%,\n      transparent 70%);\n}\n.why-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 5rem;\n  align-items: center;\n}\n.why-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.why-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: clamp(1.75rem, 3vw, 2.5rem);\n  font-weight: 800;\n  color: white;\n}\n.why-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 1.05rem;\n  line-height: 1.7;\n}\n.why-features[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.why-feat[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: flex-start;\n}\n.feat-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.2);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #a5b4fc;\n  flex-shrink: 0;\n}\n.why-feat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  font-weight: 600;\n  margin-bottom: 0.25rem;\n}\n.why-feat[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.875rem;\n  margin: 0;\n}\n.progress-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 20px;\n  padding: 1.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.pc-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n}\n.pc-header[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n}\n.pc-header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  font-weight: 600;\n}\n.pc-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.pc-streak[_ngcontent-%COMP%] {\n  margin-left: auto;\n  display: flex;\n  align-items: center;\n  gap: 0.3rem;\n  color: #fb923c;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.pc-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.pc-progress-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  font-size: 0.85rem;\n}\n.pc-progress-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  width: 130px;\n  color: rgba(255, 255, 255, 0.7);\n  flex-shrink: 0;\n}\n.pc-progress-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  width: 35px;\n  text-align: right;\n  color: white;\n  font-weight: 600;\n}\n.pc-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 6px;\n  background: rgba(255, 255, 255, 0.06);\n  border-radius: 3px;\n  overflow: hidden;\n}\n.pc-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #6366f1,\n      #8b5cf6);\n  border-radius: 3px;\n  transition: width 1s ease;\n}\n.pc-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-top: 0.75rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n}\n.pc-achievement[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #fbbf24;\n  display: flex;\n  align-items: center;\n  gap: 0.3rem;\n}\n.pc-exercises[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.ex-num[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: white;\n}\n.pc-exercises[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.exercise-section[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.02);\n  border-top: 1px solid rgba(255, 255, 255, 0.05);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.05);\n}\n.exercise-demo[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 280px;\n  gap: 2rem;\n  align-items: start;\n}\n.ex-problem[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 20px;\n  padding: 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.ex-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: rgba(99, 102, 241, 0.1);\n  border: 1px solid rgba(99, 102, 241, 0.2);\n  color: #a5b4fc;\n  padding: 0.35rem 0.875rem;\n  border-radius: 100px;\n  font-size: 0.8rem;\n  align-self: flex-start;\n}\n.ex-problem[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  font-weight: 700;\n  color: white;\n  margin: 0;\n  line-height: 1.5;\n}\n.ex-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.ex-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.8);\n  padding: 1rem 1.25rem;\n  border-radius: 12px;\n  cursor: pointer;\n  font-size: 0.9rem;\n  transition: all 0.2s;\n  text-align: left;\n}\n.ex-option[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: rgba(99, 102, 241, 0.5);\n  background: rgba(99, 102, 241, 0.08);\n}\n.ex-option.selected[_ngcontent-%COMP%] {\n  border-color: #6366f1;\n  background: rgba(99, 102, 241, 0.15);\n  color: white;\n}\n.ex-option.correct[_ngcontent-%COMP%] {\n  border-color: #10b981;\n  background: rgba(16, 185, 129, 0.1);\n  color: #6ee7b7;\n}\n.ex-option.wrong[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  background: rgba(239, 68, 68, 0.1);\n  color: #fca5a5;\n}\n.ex-option[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n}\n.opt-letter[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  background: rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.8rem;\n  flex-shrink: 0;\n}\n.btn-submit[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 0.875rem 1.5rem;\n  border-radius: 12px;\n  font-weight: 700;\n  font-size: 1rem;\n  cursor: pointer;\n  transition: all 0.2s;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  justify-content: center;\n}\n.btn-submit[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.btn-submit[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.ex-result[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: flex-start;\n  padding: 1.25rem;\n  border-radius: 12px;\n}\n.ex-result.correct[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  border: 1px solid rgba(16, 185, 129, 0.2);\n}\n.ex-result.wrong[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.2);\n}\n.ex-result[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  margin-top: 0.2rem;\n}\n.ex-result.correct[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.ex-result.wrong[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.ex-result[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  margin-bottom: 0.25rem;\n}\n.ex-result[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.875rem;\n  margin: 0;\n  line-height: 1.5;\n}\n.ex-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.ex-info-card[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.875rem;\n  align-items: center;\n  background: rgba(99, 102, 241, 0.1);\n  border: 1px solid rgba(99, 102, 241, 0.2);\n  border-radius: 14px;\n  padding: 1rem;\n}\n.ex-info-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: #a5b4fc;\n}\n.ex-info-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  font-size: 0.875rem;\n}\n.ex-info-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.6);\n}\n.ex-cta-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.2),\n      rgba(139, 92, 246, 0.2));\n  border: 1px solid rgba(99, 102, 241, 0.3);\n  border-radius: 14px;\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.ex-cta-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 0.95rem;\n  font-weight: 700;\n  margin: 0;\n}\n.ex-cta-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.8rem;\n  margin: 0;\n  line-height: 1.5;\n}\n.btn-primary-sm[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  text-decoration: none;\n  padding: 0.6rem 1rem;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 0.85rem;\n  text-align: center;\n  transition: all 0.2s;\n}\n.btn-primary-sm[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n.testimonials-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 1.25rem;\n}\n.testimonial-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 20px;\n  padding: 1.75rem;\n  transition: all 0.3s;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.testimonial-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(99, 102, 241, 0.3);\n  transform: translateY(-3px);\n}\n.t-stars[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 3px;\n}\n.t-stars[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #fbbf24;\n  font-size: 0.85rem;\n}\n.t-text[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.75);\n  font-size: 0.9rem;\n  line-height: 1.6;\n  margin: 0;\n  flex: 1;\n}\n.t-author[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  padding-top: 0.75rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n}\n.t-author[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n}\n.t-author[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  font-size: 0.875rem;\n}\n.t-author[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.775rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.pricing-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1.5rem;\n  align-items: start;\n}\n.pricing-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 24px;\n  padding: 2rem;\n  position: relative;\n  transition: all 0.3s;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.pricing-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n}\n.pricing-card.featured[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.15),\n      rgba(139, 92, 246, 0.1));\n  border-color: rgba(99, 102, 241, 0.4);\n  box-shadow: 0 0 40px rgba(99, 102, 241, 0.15);\n}\n.plan-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -14px;\n  left: 50%;\n  transform: translateX(-50%);\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  padding: 0.3rem 1rem;\n  border-radius: 100px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.plan-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.plan-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.2);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #a5b4fc;\n  font-size: 1.25rem;\n}\n.plan-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.15rem;\n  font-weight: 700;\n  margin: 0;\n}\n.plan-price[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: 0.1rem;\n}\n.price-currency[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: white;\n  font-weight: 700;\n  margin-bottom: 0.5rem;\n}\n.price-amount[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  font-weight: 900;\n  color: white;\n  font-family: "Space Grotesk", sans-serif;\n  line-height: 1;\n}\n.price-period[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: rgba(255, 255, 255, 0.5);\n  margin-bottom: 0.5rem;\n}\n.plan-desc[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.875rem;\n}\n.plan-features[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  flex: 1;\n}\n.plan-features[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  color: rgba(255, 255, 255, 0.75);\n  font-size: 0.875rem;\n}\n.plan-features[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #10b981;\n  font-size: 0.875rem;\n  flex-shrink: 0;\n}\n.btn-plan[_ngcontent-%COMP%] {\n  display: block;\n  text-align: center;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  color: white;\n  text-decoration: none;\n  padding: 0.875rem;\n  border-radius: 12px;\n  font-weight: 700;\n  transition: all 0.2s;\n}\n.btn-plan[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.12);\n}\n.btn-plan-featured[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  border-color: transparent;\n}\n.btn-plan-featured[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n.cta-final[_ngcontent-%COMP%] {\n  padding: 6rem 0;\n  position: relative;\n  overflow: hidden;\n  background:\n    radial-gradient(\n      ellipse at center,\n      rgba(99, 102, 241, 0.12) 0%,\n      transparent 70%);\n  border-top: 1px solid rgba(255, 255, 255, 0.05);\n}\n.cta-orbs[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n.cta-orb[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  filter: blur(80px);\n  opacity: 0.2;\n}\n.co1[_ngcontent-%COMP%] {\n  width: 400px;\n  height: 400px;\n  background: #6366f1;\n  top: -100px;\n  left: 10%;\n}\n.co2[_ngcontent-%COMP%] {\n  width: 300px;\n  height: 300px;\n  background: #8b5cf6;\n  bottom: -100px;\n  right: 10%;\n}\n.cta-content[_ngcontent-%COMP%] {\n  text-align: center;\n  position: relative;\n  z-index: 1;\n}\n.cta-content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 4vw, 3rem);\n  font-weight: 900;\n  color: white;\n  margin-bottom: 1rem;\n}\n.cta-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 2.5rem;\n}\n.cta-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  flex-wrap: wrap;\n  margin-bottom: 2rem;\n}\n.btn-hero-ghost[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: transparent;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  color: white;\n  text-decoration: none;\n  padding: 0.875rem 1.75rem;\n  border-radius: 12px;\n  font-weight: 600;\n  font-size: 1rem;\n  transition: all 0.3s;\n}\n.btn-hero-ghost[_ngcontent-%COMP%]:hover {\n  border-color: rgba(255, 255, 255, 0.5);\n  background: rgba(255, 255, 255, 0.05);\n}\n.cta-trust[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n.cta-trust[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 0.85rem;\n}\n.cta-trust[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n@media (max-width: 1024px) {\n  .hero-content[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 3rem;\n  }\n  .hero-visual[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .why-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .why-visual[_ngcontent-%COMP%] {\n    order: -1;\n  }\n  .pricing-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    max-width: 400px;\n    margin: 0 auto;\n  }\n  .exercise-demo[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .ex-sidebar[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .hero-content[_ngcontent-%COMP%] {\n    padding: 2rem 1.5rem;\n  }\n  .courses-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .testimonials-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .band-container[_ngcontent-%COMP%] {\n    gap: 2rem;\n  }\n  .hero-stats[_ngcontent-%COMP%] {\n    gap: 1rem;\n  }\n  .ex-sidebar[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src\\app\\features\\home\\home.component.ts", lineNumber: 14 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-HPAX2T47.js.map
