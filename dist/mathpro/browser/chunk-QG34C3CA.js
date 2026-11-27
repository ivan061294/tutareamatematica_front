import {
  AuthService
} from "./chunk-VRLSNVYE.js";
import "./chunk-4ZV2UMLE.js";
import {
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  FormsModule
} from "./chunk-CJV2N3PH.js";
import {
  CommonModule,
  __spreadValues,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-R7QVGOXT.js";

// src/app/features/exercises/exercises.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
function ExercisesComponent_For_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function ExercisesComponent_For_36_Template_button_click_0_listener() {
      const cat_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectedCat.set(cat_r2.value));
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.selectedCat() === cat_r2.value);
    \u0275\u0275advance();
    \u0275\u0275classMap(cat_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r2.label, " ");
  }
}
function ExercisesComponent_For_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function ExercisesComponent_For_39_Template_button_click_0_listener() {
      const d_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectedDiff.set(d_r5.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(d_r5.value);
    \u0275\u0275classProp("active", ctx_r2.selectedDiff() === d_r5.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r5.label, " ");
  }
}
function ExercisesComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Accede a todos los ejercicios");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Crea una cuenta gratuita para practicar sin l\xEDmites y ver tus estad\xEDsticas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 19)(7, "a", 20);
    \u0275\u0275text(8, "Crear Cuenta Gratis");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "a", 21);
    \u0275\u0275text(10, "Ya tengo cuenta");
    \u0275\u0275elementEnd()()();
  }
}
function ExercisesComponent_For_43_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function ExercisesComponent_For_43_Conditional_11_For_2_Template_button_click_0_listener() {
      const opt_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ex_r8 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectOption(ex_r8, opt_r7.id));
    });
    \u0275\u0275elementStart(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r7 = ctx.$implicit;
    const ex_r8 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("selected", ex_r8.selectedAnswer === opt_r7.id)("correct", ex_r8.answered && ex_r8.correctAnswer === opt_r7.id)("wrong", ex_r8.answered && ex_r8.selectedAnswer === opt_r7.id && ex_r8.correctAnswer !== opt_r7.id);
    \u0275\u0275property("disabled", ex_r8.answered);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opt_r7.id.toUpperCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opt_r7.text, " ");
  }
}
function ExercisesComponent_For_43_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275repeaterCreate(1, ExercisesComponent_For_43_Conditional_11_For_2_Template, 4, 9, "button", 31, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ex_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(ex_r8.options);
  }
}
function ExercisesComponent_For_43_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function ExercisesComponent_For_43_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ex_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.checkExercise(ex_r8));
    });
    \u0275\u0275text(1, " Verificar ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ex_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("disabled", !ex_r8.selectedAnswer);
  }
}
function ExercisesComponent_For_43_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ex_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("correct", ex_r8.result === "correct")("wrong", ex_r8.result === "wrong");
    \u0275\u0275advance();
    \u0275\u0275classMap(ex_r8.result === "correct" ? "fas fa-check-circle" : "fas fa-times-circle");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ex_r8.result === "correct" ? "\xA1Correcto! +" + ex_r8.points + " pts" : "Incorrecto");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ex_r8.explanation);
  }
}
function ExercisesComponent_For_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "div", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 25);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 26);
    \u0275\u0275element(7, "i", 27);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 28);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ExercisesComponent_For_43_Conditional_11_Template, 3, 0, "div", 29)(12, ExercisesComponent_For_43_Conditional_12_Template, 2, 1, "button", 30)(13, ExercisesComponent_For_43_Conditional_13_Template, 7, 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ex_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("answered", ex_r8.answered)("correct", ex_r8.result === "correct")("wrong", ex_r8.result === "wrong");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ex_r8.difficulty);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.diffLabel(ex_r8.difficulty));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ex_r8.topic);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ex_r8.points, " pts");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ex_r8.problem);
    \u0275\u0275advance();
    \u0275\u0275conditional(11, ex_r8.type === "multiple_choice" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(12, !ex_r8.answered ? 12 : 13);
  }
}
var ExercisesComponent = class _ExercisesComponent {
  constructor(auth) {
    this.auth = auth;
    this.selectedCat = signal("all");
    this.selectedDiff = signal("all");
    this.categories = [
      { value: "all", label: "Todos", icon: "fas fa-th" },
      { value: "algebra", label: "\xC1lgebra", icon: "fas fa-superscript" },
      { value: "calculus", label: "C\xE1lculo", icon: "fas fa-infinity" },
      { value: "geometry", label: "Geometr\xEDa", icon: "fas fa-shapes" },
      { value: "statistics", label: "Estad\xEDstica", icon: "fas fa-chart-bar" }
    ];
    this.difficulties = [
      { value: "all", label: "Todos" },
      { value: "easy", label: "F\xE1cil" },
      { value: "medium", label: "Medio" },
      { value: "hard", label: "Dif\xEDcil" }
    ];
    this.displayExercises = signal([]);
    this.sampleExercises = [
      { id: "1", type: "multiple_choice", problem: "\xBFCu\xE1l es el resultado de factorizar x\xB2 - 5x + 6?", topic: "Factorizaci\xF3n", difficulty: "easy", points: 10, options: [{ id: "a", text: "(x-2)(x-3)" }, { id: "b", text: "(x+2)(x+3)" }, { id: "c", text: "(x-1)(x-6)" }, { id: "d", text: "(x+1)(x-6)" }], correctAnswer: "a", explanation: "Buscamos dos n\xFAmeros que sumen -5 y multipliquen 6: son -2 y -3. Por lo tanto: (x-2)(x-3)", selectedAnswer: null, answered: false, result: null },
      { id: "2", type: "multiple_choice", problem: "Si f(x) = 2x\xB3 + x\xB2, \xBFcu\xE1l es f'(x)?", topic: "Derivadas", difficulty: "medium", points: 15, options: [{ id: "a", text: "6x\xB2 + 2x" }, { id: "b", text: "6x + 2" }, { id: "c", text: "2x\xB2 + x" }, { id: "d", text: "6x\xB3 + 2x\xB2" }], correctAnswer: "a", explanation: "Aplicando la regla de la potencia: d/dx(2x\xB3) = 6x\xB2 y d/dx(x\xB2) = 2x. Resultado: f'(x) = 6x\xB2 + 2x", selectedAnswer: null, answered: false, result: null },
      { id: "3", type: "multiple_choice", problem: "\xBFCu\xE1l es la mediana del conjunto: {3, 7, 1, 9, 5}?", topic: "Estad\xEDstica", difficulty: "easy", points: 10, options: [{ id: "a", text: "5" }, { id: "b", text: "7" }, { id: "c", text: "3" }, { id: "d", text: "6" }], correctAnswer: "a", explanation: "Ordenando: {1, 3, 5, 7, 9}. El valor central (mediana) es 5.", selectedAnswer: null, answered: false, result: null },
      { id: "4", type: "multiple_choice", problem: "\xBFCu\xE1nto es \u222B\u2081\xB3 (2x + 1) dx?", topic: "Integrales", difficulty: "hard", points: 20, options: [{ id: "a", text: "12" }, { id: "b", text: "10" }, { id: "c", text: "14" }, { id: "d", text: "8" }], correctAnswer: "a", explanation: "\u222B(2x+1)dx = x\xB2 + x. Evaluando: [3\xB2+3] - [1\xB2+1] = 12 - 2 = 10... Correcci\xF3n: [9+3]-[1+1] = 12-2 = 10. Respuesta: 10", selectedAnswer: null, answered: false, result: null },
      { id: "5", type: "multiple_choice", problem: "En un tri\xE1ngulo rect\xE1ngulo con catetos 3 y 4, \xBFcu\xE1nto mide la hipotenusa?", topic: "Geometr\xEDa", difficulty: "easy", points: 10, options: [{ id: "a", text: "5" }, { id: "b", text: "7" }, { id: "c", text: "4.5" }, { id: "d", text: "6" }], correctAnswer: "a", explanation: "Usando el teorema de Pit\xE1goras: c\xB2 = a\xB2 + b\xB2 = 9 + 16 = 25. c = \u221A25 = 5", selectedAnswer: null, answered: false, result: null },
      { id: "6", type: "multiple_choice", problem: "Resuelve: 2x + 3 = 11", topic: "\xC1lgebra B\xE1sica", difficulty: "easy", points: 5, options: [{ id: "a", text: "x = 4" }, { id: "b", text: "x = 7" }, { id: "c", text: "x = 3" }, { id: "d", text: "x = 8" }], correctAnswer: "a", explanation: "2x + 3 = 11 \u2192 2x = 8 \u2192 x = 4", selectedAnswer: null, answered: false, result: null }
    ];
  }
  ngOnInit() {
    this.displayExercises.set(this.sampleExercises.map((e) => __spreadValues({}, e)));
  }
  selectOption(ex, optId) {
    if (!ex.answered)
      ex.selectedAnswer = optId;
  }
  checkExercise(ex) {
    ex.answered = true;
    ex.result = ex.selectedAnswer === ex.correctAnswer ? "correct" : "wrong";
  }
  diffLabel(d) {
    return { easy: "F\xE1cil", medium: "Medio", hard: "Dif\xEDcil" }[d] || d;
  }
  static {
    this.\u0275fac = function ExercisesComponent_Factory(t) {
      return new (t || _ExercisesComponent)(\u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExercisesComponent, selectors: [["app-exercises"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 44, vars: 1, consts: [[1, "exercises-page"], [1, "page-hero"], [1, "container"], [1, "section-tag"], [1, "gradient-text"], [1, "ex-stats-row"], [1, "ex-stat"], [1, "container", "ex-body"], [1, "ex-filters"], [1, "filter-pills"], [1, "pill", 3, "active"], [1, "diff-pills"], [1, "diff-pill", 3, "class", "active"], [1, "login-prompt"], [1, "exercises-grid"], [1, "ex-card", 3, "answered", "correct", "wrong"], [1, "pill", 3, "click"], [1, "diff-pill", 3, "click"], [1, "fas", "fa-lock"], [1, "lp-actions"], ["routerLink", "/auth/registro", 1, "btn-primary"], ["routerLink", "/auth/login", 1, "btn-ghost"], [1, "ex-card"], [1, "ex-card-header"], [1, "ex-diff"], [1, "ex-topic"], [1, "ex-points"], [1, "fas", "fa-star"], [1, "ex-question"], [1, "ex-options"], [1, "btn-check", 3, "disabled"], [1, "ex-opt", 3, "selected", "correct", "wrong", "disabled"], [1, "ex-opt", 3, "click", "disabled"], [1, "opt-letter"], [1, "btn-check", 3, "click", "disabled"], [1, "ex-feedback"]], template: function ExercisesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
        \u0275\u0275text(4, "Pr\xE1ctica Interactiva");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1");
        \u0275\u0275text(6, "Ejercicios de ");
        \u0275\u0275elementStart(7, "span", 4);
        \u0275\u0275text(8, "Matem\xE1ticas");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10, "Pon a prueba tu conocimiento con m\xE1s de 500 ejercicios clasificados por tema y dificultad");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 5)(12, "div", 6)(13, "strong");
        \u0275\u0275text(14, "+500");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span");
        \u0275\u0275text(16, "Ejercicios");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 6)(18, "strong");
        \u0275\u0275text(19, "6");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "span");
        \u0275\u0275text(21, "Categor\xEDas");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 6)(23, "strong");
        \u0275\u0275text(24, "3");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "span");
        \u0275\u0275text(26, "Niveles");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "div", 6)(28, "strong");
        \u0275\u0275text(29, "87%");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "span");
        \u0275\u0275text(31, "Tasa de \xE9xito");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(32, "div", 7)(33, "div", 8)(34, "div", 9);
        \u0275\u0275repeaterCreate(35, ExercisesComponent_For_36_Template, 3, 5, "button", 10, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "div", 11);
        \u0275\u0275repeaterCreate(38, ExercisesComponent_For_39_Template, 2, 5, "button", 12, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(40, ExercisesComponent_Conditional_40_Template, 11, 0, "div", 13);
        \u0275\u0275elementStart(41, "div", 14);
        \u0275\u0275repeaterCreate(42, ExercisesComponent_For_43_Template, 14, 14, "div", 15, _forTrack1);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(35);
        \u0275\u0275repeater(ctx.categories);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.difficulties);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(40, !ctx.auth.isLoggedIn() ? 40 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.displayExercises());
      }
    }, dependencies: [CommonModule, FormsModule, RouterLink], styles: ["\n\n.exercises-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.page-hero[_ngcontent-%COMP%] {\n  padding: 7rem 0 3rem;\n  text-align: center;\n  background:\n    radial-gradient(\n      ellipse at top,\n      rgba(99, 102, 241, 0.1) 0%,\n      transparent 60%);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.section-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(99, 102, 241, 0.15);\n  border: 1px solid rgba(99, 102, 241, 0.3);\n  color: #a5b4fc;\n  padding: 0.35rem 1rem;\n  border-radius: 100px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.page-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 900;\n  color: white;\n  margin-bottom: 0.75rem;\n}\n.page-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  margin-bottom: 2rem;\n}\n.gradient-text[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6,\n      #06b6d4);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n.ex-stats-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 3rem;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n.ex-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1.75rem;\n  font-weight: 900;\n  color: white;\n}\n.ex-stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.ex-body[_ngcontent-%COMP%] {\n  padding: 2.5rem 1.5rem 5rem;\n}\n.ex-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n.filter-pills[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n}\n.pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.7);\n  padding: 0.5rem 1.25rem;\n  border-radius: 100px;\n  cursor: pointer;\n  font-size: 0.875rem;\n  transition: all 0.2s;\n}\n.pill.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border-color: transparent;\n}\n.diff-pills[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.diff-pill[_ngcontent-%COMP%] {\n  padding: 0.4rem 1rem;\n  border-radius: 100px;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 600;\n  border: none;\n  transition: all 0.2s;\n}\n.diff-pill.easy[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #6ee7b7;\n}\n.diff-pill.medium[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #fcd34d;\n}\n.diff-pill.hard[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #fca5a5;\n}\n.diff-pill.active.easy[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.3);\n}\n.diff-pill.active.medium[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.3);\n}\n.diff-pill.active.hard[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.3);\n}\n.login-prompt[_ngcontent-%COMP%] {\n  text-align: center;\n  background: rgba(99, 102, 241, 0.08);\n  border: 1px solid rgba(99, 102, 241, 0.2);\n  border-radius: 20px;\n  padding: 3rem;\n  margin-bottom: 2rem;\n}\n.login-prompt[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  color: #a5b4fc;\n  margin-bottom: 1rem;\n}\n.login-prompt[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.25rem;\n  margin-bottom: 0.5rem;\n}\n.login-prompt[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  margin-bottom: 1.5rem;\n}\n.lp-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  text-decoration: none;\n  padding: 0.75rem 1.5rem;\n  border-radius: 10px;\n  font-weight: 700;\n}\n.btn-ghost[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  color: white;\n  text-decoration: none;\n  padding: 0.75rem 1.5rem;\n  border-radius: 10px;\n  font-weight: 600;\n}\n.exercises-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));\n  gap: 1.5rem;\n}\n.ex-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 16px;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  transition: all 0.3s;\n}\n.ex-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(99, 102, 241, 0.3);\n}\n.ex-card.correct[_ngcontent-%COMP%] {\n  border-color: rgba(16, 185, 129, 0.3);\n}\n.ex-card.wrong[_ngcontent-%COMP%] {\n  border-color: rgba(239, 68, 68, 0.2);\n}\n.ex-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.ex-diff[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.6rem;\n  border-radius: 100px;\n  font-size: 0.7rem;\n  font-weight: 600;\n}\n.ex-diff.easy[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.15);\n  color: #6ee7b7;\n}\n.ex-diff.medium[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #fcd34d;\n}\n.ex-diff.hard[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #fca5a5;\n}\n.ex-topic[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.ex-points[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 0.8rem;\n  color: #fbbf24;\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n  font-weight: 600;\n}\n.ex-question[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 0.925rem;\n  font-weight: 600;\n  line-height: 1.5;\n}\n.ex-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.ex-opt[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.8);\n  padding: 0.75rem 1rem;\n  border-radius: 10px;\n  cursor: pointer;\n  font-size: 0.875rem;\n  transition: all 0.2s;\n  text-align: left;\n}\n.ex-opt[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: rgba(99, 102, 241, 0.4);\n}\n.ex-opt.selected[_ngcontent-%COMP%] {\n  border-color: #6366f1;\n  background: rgba(99, 102, 241, 0.1);\n}\n.ex-opt.correct[_ngcontent-%COMP%] {\n  border-color: #10b981;\n  background: rgba(16, 185, 129, 0.1);\n  color: #6ee7b7;\n}\n.ex-opt.wrong[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  background: rgba(239, 68, 68, 0.08);\n  color: #fca5a5;\n}\n.ex-opt[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n}\n.opt-letter[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  background: rgba(255, 255, 255, 0.08);\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.75rem;\n  flex-shrink: 0;\n}\n.btn-check[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 0.75rem;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn-check[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.ex-feedback[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  align-items: flex-start;\n  padding: 0.875rem;\n  border-radius: 10px;\n}\n.ex-feedback.correct[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  border: 1px solid rgba(16, 185, 129, 0.2);\n}\n.ex-feedback.wrong[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.15);\n}\n.ex-feedback[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  margin-top: 0.1rem;\n}\n.ex-feedback.correct[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.ex-feedback.wrong[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.ex-feedback[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  font-size: 0.875rem;\n  margin-bottom: 0.25rem;\n}\n.ex-feedback[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.8rem;\n  margin: 0;\n  line-height: 1.5;\n}\n@media (max-width: 768px) {\n  .exercises-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=exercises.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExercisesComponent, { className: "ExercisesComponent", filePath: "src\\app\\features\\exercises\\exercises.component.ts", lineNumber: 176 });
})();
export {
  ExercisesComponent
};
//# sourceMappingURL=chunk-QG34C3CA.js.map
