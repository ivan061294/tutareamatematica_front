import {
  CoursesService
} from "./chunk-ZLJFVK2N.js";
import "./chunk-4ZV2UMLE.js";
import {
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  RadioControlValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-R7QVGOXT.js";

// src/app/features/courses/courses-list/courses-list.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
var _c0 = (a0) => ["/cursos", a0];
function CoursesListComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 9)(1, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function CoursesListComponent_For_19_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedCategory, $event) || (ctx_r1.selectedCategory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function CoursesListComponent_For_19_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", cat_r3.value);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.selectedCategory);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r3.label, " ");
  }
}
function CoursesListComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 9)(1, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function CoursesListComponent_For_24_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedLevel, $event) || (ctx_r1.selectedLevel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function CoursesListComponent_For_24_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lvl_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", lvl_r5.value);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.selectedLevel);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lvl_r5.label, " ");
  }
}
function CoursesListComponent_For_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 9)(1, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function CoursesListComponent_For_29_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedPrice, $event) || (ctx_r1.selectedPrice = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function CoursesListComponent_For_29_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", p_r7.value);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.selectedPrice);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r7.label, " ");
  }
}
function CoursesListComponent_For_47_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 25);
  }
  if (rf & 2) {
    const course_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", course_r8.thumbnailUrl, \u0275\u0275sanitizeUrl)("alt", course_r8.title);
  }
}
function CoursesListComponent_For_47_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275elementEnd();
  }
}
function CoursesListComponent_For_47_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const course_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("$", course_r8.originalPrice, "");
  }
}
function CoursesListComponent_For_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 24);
    \u0275\u0275template(2, CoursesListComponent_For_47_Conditional_2_Template, 1, 2, "img", 25)(3, CoursesListComponent_For_47_Conditional_3_Template, 2, 0);
    \u0275\u0275elementStart(4, "div", 26);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 27)(7, "div", 28);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h3");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 29)(14, "span");
    \u0275\u0275element(15, "i", 30);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275element(18, "i", 31);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 32)(21, "div", 33)(22, "strong");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, CoursesListComponent_For_47_Conditional_24_Template, 2, 1, "span", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 35);
    \u0275\u0275element(26, "i", 36);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const course_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(13, _c0, course_r8.slug));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(2, course_r8.thumbnailUrl ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(course_r8.level);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.levelLabel(course_r8.level));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.categoryLabel(course_r8.category));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(course_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(course_r8.shortDescription);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", course_r8.instructorName, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", course_r8.totalExercises || 0, " ejercicios");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(course_r8.price === 0 ? "Gratis" : "$" + course_r8.price);
    \u0275\u0275advance();
    \u0275\u0275conditional(24, course_r8.originalPrice > course_r8.price ? 24 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (course_r8.rating || 4.8).toFixed(1), " ");
  }
}
function CoursesListComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "i", 4);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "No se encontraron cursos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Prueba con otros filtros o t\xE9rminos de b\xFAsqueda");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 39);
    \u0275\u0275listener("click", function CoursesListComponent_Conditional_48_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(7, "Ver todos los cursos");
    \u0275\u0275elementEnd()();
  }
}
var CoursesListComponent = class _CoursesListComponent {
  constructor(coursesService) {
    this.coursesService = coursesService;
    this.allCourses = signal([]);
    this.filteredCourses = signal([]);
    this.search = "";
    this.selectedCategory = "all";
    this.selectedLevel = "all";
    this.selectedPrice = "all";
    this.sortBy = "featured";
    this.categories = [
      { value: "all", label: "Todos" },
      { value: "algebra", label: "\xC1lgebra" },
      { value: "calculus", label: "C\xE1lculo" },
      { value: "geometry", label: "Geometr\xEDa" },
      { value: "statistics", label: "Estad\xEDstica" },
      { value: "trigonometry", label: "Trigonometr\xEDa" },
      { value: "arithmetic", label: "Aritm\xE9tica" }
    ];
    this.levels = [
      { value: "all", label: "Todos" },
      { value: "beginner", label: "B\xE1sico" },
      { value: "intermediate", label: "Intermedio" },
      { value: "advanced", label: "Avanzado" }
    ];
    this.priceFilters = [
      { value: "all", label: "Todos" },
      { value: "free", label: "Gratuitos" },
      { value: "paid", label: "De pago" }
    ];
  }
  ngOnInit() {
    this.coursesService.getAll().subscribe({
      next: (res) => {
        this.allCourses.set(res.items);
        this.filteredCourses.set(res.items);
      },
      error: () => {
      }
    });
  }
  applyFilters() {
    let result = [...this.allCourses()];
    if (this.search)
      result = result.filter((c) => c.title.toLowerCase().includes(this.search.toLowerCase()));
    if (this.selectedCategory !== "all")
      result = result.filter((c) => c.category === this.selectedCategory);
    if (this.selectedLevel !== "all")
      result = result.filter((c) => c.level === this.selectedLevel);
    if (this.selectedPrice === "free")
      result = result.filter((c) => c.price === 0);
    if (this.selectedPrice === "paid")
      result = result.filter((c) => c.price > 0);
    if (this.sortBy === "price-asc")
      result.sort((a, b) => a.price - b.price);
    if (this.sortBy === "price-desc")
      result.sort((a, b) => b.price - a.price);
    if (this.sortBy === "rating")
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    this.filteredCourses.set(result);
  }
  clearFilters() {
    this.search = "";
    this.selectedCategory = "all";
    this.selectedLevel = "all";
    this.selectedPrice = "all";
    this.sortBy = "featured";
    this.filteredCourses.set(this.allCourses());
  }
  levelLabel(l) {
    return { beginner: "B\xE1sico", intermediate: "Intermedio", advanced: "Avanzado" }[l] || l;
  }
  categoryLabel(c) {
    return { algebra: "\xC1lgebra", calculus: "C\xE1lculo", geometry: "Geometr\xEDa", statistics: "Estad\xEDstica", trigonometry: "Trigonometr\xEDa", arithmetic: "Aritm\xE9tica" }[c] || c;
  }
  static {
    this.\u0275fac = function CoursesListComponent_Factory(t) {
      return new (t || _CoursesListComponent)(\u0275\u0275directiveInject(CoursesService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CoursesListComponent, selectors: [["app-courses-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 49, vars: 4, consts: [[1, "page-header"], [1, "container"], [1, "gradient-text"], [1, "search-bar"], [1, "fas", "fa-search"], ["placeholder", "Buscar curso...", 3, "ngModelChange", "ngModel"], [1, "container", "page-body"], [1, "filters"], [1, "filter-group"], [1, "checkbox-label"], [1, "btn-clear", 3, "click"], [1, "courses-content"], [1, "results-header"], [3, "ngModelChange", "change", "ngModel"], ["value", "featured"], ["value", "price-asc"], ["value", "price-desc"], ["value", "rating"], [1, "courses-grid"], [1, "course-card", 3, "routerLink"], [1, "empty-state"], ["type", "radio", "name", "cat", 3, "ngModelChange", "change", "value", "ngModel"], ["type", "radio", "name", "lvl", 3, "ngModelChange", "change", "value", "ngModel"], ["type", "radio", "name", "price", 3, "ngModelChange", "change", "value", "ngModel"], [1, "card-thumb"], ["loading", "lazy", 1, "thumb-img", 3, "src", "alt"], [1, "card-level"], [1, "card-body"], [1, "card-category"], [1, "card-meta"], [1, "fas", "fa-user"], [1, "fas", "fa-pencil-alt"], [1, "card-footer"], [1, "card-price"], [1, "original"], [1, "card-rating"], [1, "fas", "fa-star"], [1, "thumb-placeholder"], [1, "fas", "fa-calculator"], [1, "btn-primary-sm", 3, "click"]], template: function CoursesListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1");
        \u0275\u0275text(3, "Todos los ");
        \u0275\u0275elementStart(4, "span", 2);
        \u0275\u0275text(5, "Cursos");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "p");
        \u0275\u0275text(7, "Encuentra el curso perfecto para dominar las matem\xE1ticas que necesitas");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 3);
        \u0275\u0275element(9, "i", 4);
        \u0275\u0275elementStart(10, "input", 5);
        \u0275\u0275twoWayListener("ngModelChange", function CoursesListComponent_Template_input_ngModelChange_10_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function CoursesListComponent_Template_input_ngModelChange_10_listener() {
          return ctx.applyFilters();
        });
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(11, "div", 6)(12, "aside", 7)(13, "h3");
        \u0275\u0275text(14, "Filtros");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 8)(16, "label");
        \u0275\u0275text(17, "Categor\xEDa");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(18, CoursesListComponent_For_19_Template, 3, 3, "label", 9, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 8)(21, "label");
        \u0275\u0275text(22, "Nivel");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(23, CoursesListComponent_For_24_Template, 3, 3, "label", 9, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 8)(26, "label");
        \u0275\u0275text(27, "Precio");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(28, CoursesListComponent_For_29_Template, 3, 3, "label", 9, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "button", 10);
        \u0275\u0275listener("click", function CoursesListComponent_Template_button_click_30_listener() {
          return ctx.clearFilters();
        });
        \u0275\u0275text(31, "Limpiar filtros");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "div", 11)(33, "div", 12)(34, "span");
        \u0275\u0275text(35);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "select", 13);
        \u0275\u0275twoWayListener("ngModelChange", function CoursesListComponent_Template_select_ngModelChange_36_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.sortBy, $event) || (ctx.sortBy = $event);
          return $event;
        });
        \u0275\u0275listener("change", function CoursesListComponent_Template_select_change_36_listener() {
          return ctx.applyFilters();
        });
        \u0275\u0275elementStart(37, "option", 14);
        \u0275\u0275text(38, "M\xE1s populares");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "option", 15);
        \u0275\u0275text(40, "Precio: menor a mayor");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "option", 16);
        \u0275\u0275text(42, "Precio: mayor a menor");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "option", 17);
        \u0275\u0275text(44, "Mejor valorados");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(45, "div", 18);
        \u0275\u0275repeaterCreate(46, CoursesListComponent_For_47_Template, 28, 15, "div", 19, _forTrack1);
        \u0275\u0275elementEnd();
        \u0275\u0275template(48, CoursesListComponent_Conditional_48_Template, 8, 0, "div", 20);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275twoWayProperty("ngModel", ctx.search);
        \u0275\u0275advance(8);
        \u0275\u0275repeater(ctx.categories);
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.levels);
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.priceFilters);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("", ctx.filteredCourses().length, " cursos encontrados");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.sortBy);
        \u0275\u0275advance(10);
        \u0275\u0275repeater(ctx.filteredCourses());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(48, ctx.filteredCourses().length === 0 ? 48 : -1);
      }
    }, dependencies: [CommonModule, RouterLink, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  padding: 8rem 0 3rem;\n  background:\n    radial-gradient(\n      ellipse at top,\n      rgba(99, 102, 241, 0.1) 0%,\n      transparent 60%);\n  text-align: center;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 900;\n  color: white;\n  margin-bottom: 0.75rem;\n}\n.page-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  margin-bottom: 2rem;\n}\n.search-bar[_ngcontent-%COMP%] {\n  max-width: 500px;\n  margin: 0 auto;\n  position: relative;\n}\n.search-bar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: rgba(255, 255, 255, 0.4);\n}\n.search-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 12px;\n  padding: 0.875rem 1rem 0.875rem 2.75rem;\n  color: white;\n  font-size: 0.95rem;\n  outline: none;\n  transition: border-color 0.2s;\n  box-sizing: border-box;\n}\n.search-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: rgba(99, 102, 241, 0.5);\n}\n.search-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.3);\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.page-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 2.5rem;\n  padding: 2.5rem 1.5rem 4rem;\n}\n.filters[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 90px;\n  height: fit-content;\n}\n.filters[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: 700;\n  margin-bottom: 1.5rem;\n}\n.filter-group[_ngcontent-%COMP%] {\n  margin-bottom: 1.75rem;\n}\n.filter-group[_ngcontent-%COMP%]    > label[_ngcontent-%COMP%]:first-child {\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  margin-bottom: 0.75rem;\n  display: block;\n}\n.checkbox-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.875rem;\n  padding: 0.4rem 0;\n  cursor: pointer;\n}\n.checkbox-label[_ngcontent-%COMP%]:hover {\n  color: white;\n}\n.btn-clear[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  color: rgba(255, 255, 255, 0.5);\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 0.85rem;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn-clear[_ngcontent-%COMP%]:hover {\n  color: white;\n  border-color: rgba(255, 255, 255, 0.3);\n}\n.results-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.875rem;\n}\n.results-header[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  color: white;\n  padding: 0.4rem 0.75rem;\n  border-radius: 8px;\n  outline: none;\n  cursor: pointer;\n}\n.courses-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n.course-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 16px;\n  overflow: hidden;\n  cursor: pointer;\n  transition: all 0.3s;\n}\n.course-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  border-color: rgba(99, 102, 241, 0.3);\n}\n.card-thumb[_ngcontent-%COMP%] {\n  height: 160px;\n  position: relative;\n}\n.thumb-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.3s;\n}\n.course-card[_ngcontent-%COMP%]:hover   .thumb-img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.thumb-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.3),\n      rgba(139, 92, 246, 0.2));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 3rem;\n  color: rgba(255, 255, 255, 0.3);\n}\n.card-level[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.75rem;\n  left: 0.75rem;\n  padding: 0.2rem 0.65rem;\n  border-radius: 100px;\n  font-size: 0.7rem;\n  font-weight: 600;\n}\n.card-level.beginner[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n}\n.card-level.intermediate[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fcd34d;\n}\n.card-level.advanced[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.card-category[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #a5b4fc;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.card-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1rem;\n  font-weight: 700;\n  margin: 0;\n  line-height: 1.3;\n}\n.card-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.8rem;\n  margin: 0;\n}\n.card-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  font-size: 0.775rem;\n  color: rgba(255, 255, 255, 0.5);\n  flex-wrap: wrap;\n}\n.card-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #6366f1;\n  margin-right: 0.25rem;\n}\n.card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 0.75rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n}\n.card-price[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.15rem;\n  font-weight: 800;\n}\n.original[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.3);\n  text-decoration: line-through;\n  font-size: 0.8rem;\n  margin-left: 0.4rem;\n}\n.card-rating[_ngcontent-%COMP%] {\n  color: #fbbf24;\n  font-size: 0.875rem;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 4rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  margin-bottom: 0.5rem;\n}\n.btn-primary-sm[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 0.6rem 1.25rem;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  margin-top: 1rem;\n}\n.gradient-text[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6,\n      #06b6d4);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n@media (max-width: 900px) {\n  .page-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .filters[_ngcontent-%COMP%] {\n    position: static;\n    display: flex;\n    gap: 1.5rem;\n    flex-wrap: wrap;\n  }\n  .filter-group[_ngcontent-%COMP%] {\n    margin: 0;\n    min-width: 150px;\n  }\n}\n/*# sourceMappingURL=courses-list.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CoursesListComponent, { className: "CoursesListComponent", filePath: "src\\app\\features\\courses\\courses-list\\courses-list.component.ts", lineNumber: 81 });
})();
export {
  CoursesListComponent
};
//# sourceMappingURL=chunk-7SXWSJZT.js.map
